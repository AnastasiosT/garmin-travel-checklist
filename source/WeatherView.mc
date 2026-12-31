import Toybox.Application;
import Toybox.Communications;
import Toybox.Graphics;
import Toybox.Lang;
import Toybox.PersistedContent;
import Toybox.Time;
import Toybox.Time.Gregorian;
import Toybox.WatchUi;

// Wetter und Uhrzeit am Zielort (Open-Meteo, kostenlos, ohne Key).
// Ergebnis wird gespeichert und ist offline sichtbar.
module Weather {

    function cached(iata as String) as Dictionary? {
        var w = Application.Storage.getValue("wx");
        if (w instanceof Dictionary && w["iata"] != null && w["iata"].toString().equals(iata)) {
            return w;
        }
        return null;
    }

    // Ortszeit am Ziel aus gespeichertem UTC-Versatz, "" wenn unbekannt
    function destTime(iata as String) as String {
        var w = cached(iata);
        if (w == null || !(w["off"] instanceof Number)) {
            return "";
        }
        return RLData.hhmm(Time.now().value() + (w["off"] as Number));
    }

    function codeText(c as Number) as String {
        if (c == 0) { return "Klar"; }
        if (c == 1) { return "Heiter"; }
        if (c == 2) { return "Wolkig"; }
        if (c == 3) { return "Bedeckt"; }
        if (c == 45 || c == 48) { return "Nebel"; }
        if (c >= 51 && c <= 57) { return "Niesel"; }
        if (c >= 61 && c <= 67) { return "Regen"; }
        if (c >= 71 && c <= 77) { return "Schnee"; }
        if (c >= 80 && c <= 82) { return "Schauer"; }
        if (c == 85 || c == 86) { return "Schneeschauer"; }
        if (c >= 95) { return "Gewitter"; }
        return "?";
    }

    // Abflugtag des nächsten Flugs als "YYYY-MM-DD" ("" wenn keiner)
    function nextDate() as String {
        var segs = RLData.segments();
        var idx = RLData.nextSegment(segs);
        if (idx < 0) {
            return "";
        }
        var s = segs[idx];
        return RLData.isoDate((s[:dep] as Number) + (s[:tz] as Number));
    }

    // Ziel des nächsten Flugs
    function nextDest() as String {
        var segs = RLData.segments();
        var idx = RLData.nextSegment(segs);
        if (idx < 0) {
            return "";
        }
        return Airports.ends(segs[idx][:route] as String)[1];
    }
}

class WeatherView extends WatchUi.View {
    private var _iata as String;
    private var _msg as String = "";
    private var _loading as Boolean = false;

    function initialize(iata as String) {
        View.initialize();
        _iata = iata;
    }

    function onShow() as Void {
        var w = Weather.cached(_iata);
        // automatisch laden, wenn nichts da oder älter als 3 Stunden
        if (w == null || !(w["t"] instanceof Number) || Time.now().value() - (w["t"] as Number) > 3 * 3600) {
            load();
        }
    }

    function load() as Void {
        if (_loading) {
            return;
        }
        var c = Airports.coords(_iata);
        if (c == null) {
            _msg = "Flughafen unbekannt";
            WatchUi.requestUpdate();
            return;
        }
        _loading = true;
        _msg = "Lade Wetter…";
        WatchUi.requestUpdate();
        Communications.makeWebRequest(
            "https://api.open-meteo.com/v1/forecast",
            params(c),
            {
                :method => Communications.HTTP_REQUEST_METHOD_GET,
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onWeather)
        );
    }

    // "2026-11-14" -> 20261114
    private function dnum(iso as String) as Number {
        var p = RLData.split(iso, '-');
        if (p.size() < 3) { return 0; }
        var n = (p[0] + p[1] + p[2]).toNumber();
        return (n == null) ? 0 : n;
    }

    private function params(c as Array<Float>) as Dictionary {
        var p = {
            "latitude" => c[0],
            "longitude" => c[1],
            "current" => "temperature_2m,weather_code",
            "daily" => "weather_code,temperature_2m_max,temperature_2m_min",
            "timezone" => "auto"
        };
        var now = Time.now().value();
        var start = Weather.nextDate();
        var today = RLData.isoDate(now);
        // Reisetag in der Zukunft und innerhalb der Vorhersage (max. 13 Tage)
        if (start.length() == 10 && dnum(start) > dnum(today)
            && dnum(start) <= dnum(RLData.isoDate(now + 13 * 86400))) {
            var segs = RLData.segments();
            var s = segs[RLData.nextSegment(segs)];
            var t0 = (s[:dep] as Number) + (s[:tz] as Number);
            p.put("start_date", start);
            p.put("end_date", RLData.isoDate(t0 + 2 * 86400));
        } else {
            p.put("forecast_days", 3);
        }
        return p;
    }

    function onWeather(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        _loading = false;
        Log.i("Wetter " + _iata + " " + code);
        if (code != 200 || !(data instanceof Dictionary)) {
            _msg = (code == -104 || code == -2) ? "Kein Handy verbunden" : "Fehler " + code;
            WatchUi.requestUpdate();
            return;
        }
        var cur = data["current"];
        var daily = data["daily"];
        var days = [] as Array;
        if (daily instanceof Dictionary && daily["time"] instanceof Array) {
            var tms = daily["time"] as Array;
            var mx = daily["temperature_2m_max"] as Array;
            var mn = daily["temperature_2m_min"] as Array;
            var wc = daily["weather_code"] as Array;
            for (var i = 0; i < tms.size() && i < 3; i++) {
                days.add([tms[i].toString(), num(mx[i]), num(mn[i]), num(wc[i])]);
            }
        }
        var off = data["utc_offset_seconds"];
        Application.Storage.setValue("wx", {
            "iata" => _iata,
            "t" => Time.now().value(),
            "off" => (off instanceof Number) ? off : 0,
            "temp" => (cur instanceof Dictionary) ? num(cur["temperature_2m"]) : 0,
            "code" => (cur instanceof Dictionary) ? num(cur["weather_code"]) : -1,
            "days" => days
        } as Dictionary<String, Application.PropertyValueType>);
        _msg = "";
        WatchUi.requestUpdate();
    }

    private function num(v) as Number {
        if (v instanceof Number) { return v; }
        if (v instanceof Float || v instanceof Double) { return v.toNumber(); }
        return 0;
    }

    private function weekday(iso as String) as String {
        var p = RLData.split(iso, '-');
        if (p.size() < 3) { return ""; }
        var y = p[0].toNumber(); var m = p[1].toNumber(); var d = p[2].toNumber();
        if (y == null || m == null || d == null) { return ""; }
        var mo = Gregorian.moment({ :year => y, :month => m, :day => d, :hour => 12 });
        var info = Gregorian.utcInfo(mo, Time.FORMAT_SHORT);
        var names = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
        return names[(info.day_of_week as Number) - 1];
    }

    function onUpdate(dc as Graphics.Dc) as Void {
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
        dc.clear();
        var h = dc.getHeight();
        line(dc, h * 13 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Ziel");
        line(dc, h * 23 / 100, Graphics.FONT_MEDIUM, Graphics.COLOR_WHITE, _iata);

        var w = Weather.cached(_iata);
        if (w != null) {
            line(dc, h * 34 / 100, Graphics.FONT_SMALL, Graphics.COLOR_YELLOW, "Ortszeit " + Weather.destTime(_iata));
            line(dc, h * 47 / 100, Graphics.FONT_LARGE, Graphics.COLOR_WHITE,
                 (w["temp"] as Number) + "° " + Weather.codeText(w["code"] as Number));
            var days = w["days"];
            if (days instanceof Array) {
                for (var i = 0; i < days.size(); i++) {
                    var d = days[i] as Array;
                    line(dc, h * (60 + i * 8) / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY,
                         weekday(d[0].toString()) + "  " + d[1] + "°/" + d[2] + "°  " + Weather.codeText(d[3] as Number));
                }
            }
            if (_msg.length() == 0) {
                _msg = "";
                line(dc, h * 88 / 100, Graphics.FONT_XTINY, Graphics.COLOR_DK_GRAY,
                     "Stand " + RLData.hhmm((w["t"] as Number) + RLData.parseOffset(RLData.prop("HomeTz"))));
            }
        } else if (_msg.length() == 0) {
            _msg = "Tippen: Wetter laden";
        }
        if (_msg.length() > 0) {
            line(dc, h * 88 / 100, Graphics.FONT_XTINY, Graphics.COLOR_ORANGE, _msg);
        }
    }

    private function line(dc as Graphics.Dc, y as Number, font as Graphics.FontType,
                          color as Graphics.ColorType, text as String) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(dc.getWidth() / 2, y, font, text,
                    Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}

class WeatherDelegate extends WatchUi.BehaviorDelegate {
    private var _view as WeatherView;

    function initialize(view as WeatherView) {
        BehaviorDelegate.initialize();
        _view = view;
    }

    function onSelect() as Boolean {
        _view.load();
        return true;
    }

    function onTap(evt as WatchUi.ClickEvent) as Boolean {
        _view.load();
        return true;
    }
}
