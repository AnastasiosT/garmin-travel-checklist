import Toybox.Activity;
import Toybox.Graphics;
import Toybox.Lang;
import Toybox.Math;
import Toybox.Position;
import Toybox.Time;
import Toybox.Time.Gregorian;
import Toybox.WatchUi;

// "Im Flug": GPS-Position -> Restdistanz, Geschwindigkeit, Höhe, Ankunftsschätzung.
// Funktioniert offline. GPS läuft nur, solange die Ansicht offen ist.
class FlightView extends WatchUi.View {
    private var _seg as Dictionary? = null;
    private var _from as String = "";
    private var _to as String = "";
    private var _lat as Float? = null;
    private var _lon as Float? = null;
    private var _speed as Float = 0.0;      // m/s
    private var _alt as Float? = null;      // m
    private var _quality as Number = 0;
    private var _fixAt as Number = 0;

    function initialize() {
        View.initialize();
        _seg = currentSegment();
        if (_seg != null) {
            var e = Airports.ends((_seg as Dictionary)[:route] as String);
            _from = e[0];
            _to = e[1];
        }
    }

    // laufender Flug (Abflug vor max. 16 h) oder sonst der nächste
    private function currentSegment() as Dictionary? {
        var segs = RLData.segments();
        var now = Time.now().value();
        var best = null;
        for (var i = 0; i < segs.size(); i++) {
            var d = segs[i][:dep];
            if (d != null && (d as Number) <= now && now - (d as Number) < 16 * 3600) {
                best = segs[i];
            }
        }
        if (best != null) {
            return best;
        }
        var idx = RLData.nextSegment(segs);
        return (idx >= 0) ? segs[idx] : null;
    }

    function onShow() as Void {
        Position.enableLocationEvents(Position.LOCATION_CONTINUOUS, method(:onPosition));
        Log.i("GPS an (" + _from + "-" + _to + ")");
    }

    function onHide() as Void {
        Position.enableLocationEvents(Position.LOCATION_DISABLE, method(:onPosition));
        Log.i("GPS aus");
    }

    function onPosition(info as Position.Info) as Void {
        if (info.position != null) {
            var deg = (info.position as Position.Location).toDegrees();
            _lat = deg[0].toFloat();
            _lon = deg[1].toFloat();
        }
        _speed = (info.speed == null) ? 0.0 : (info.speed as Float);
        _alt = (info.altitude == null) ? null : (info.altitude as Float);
        _quality = (info.accuracy == null) ? 0 : (info.accuracy as Number);
        _fixAt = Time.now().value();
        WatchUi.requestUpdate();
    }

    private function distTo(iata as String) as Number {
        var c = Airports.coords(iata);
        if (c == null || _lat == null || _lon == null) {
            return -1;
        }
        var r = Math.PI / 180.0;
        var la1 = (_lat as Float) * r; var la2 = c[0] * r;
        var dla = la2 - la1;
        var dlo = (c[1] - (_lon as Float)) * r;
        var h = Math.sin(dla / 2) * Math.sin(dla / 2)
              + Math.cos(la1) * Math.cos(la2) * Math.sin(dlo / 2) * Math.sin(dlo / 2);
        return (2 * 6371 * Math.asin(Math.sqrt(h))).toNumber();
    }

    // Kabinenhöhe aus dem Luftdruck (Barometer)
    private function cabinAlt() as Number? {
        var ai = Activity.getActivityInfo();
        if (ai == null || ai.ambientPressure == null) {
            return null;
        }
        var p = (ai.ambientPressure as Float);   // Pa
        if (p <= 0) {
            return null;
        }
        return (44330.0 * (1.0 - Math.pow(p / 101325.0, 0.1903))).toNumber();
    }

    function onUpdate(dc as Graphics.Dc) as Void {
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
        dc.clear();
        var h = dc.getHeight();

        if (_seg == null) {
            line(dc, h / 2, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, "Kein Flug");
            return;
        }
        var s = _seg as Dictionary;
        line(dc, h * 13 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Im Flug | " + (s[:flight] as String));
        line(dc, h * 23 / 100, Graphics.FONT_MEDIUM, Graphics.COLOR_WHITE, _from + " > " + _to);

        var cabin = cabinAlt();
        var cabinTxt = (cabin == null) ? "" : "Kabine " + cabin + " m";

        if (_lat == null) {
            line(dc, h * 45 / 100, Graphics.FONT_SMALL, Graphics.COLOR_YELLOW, "Suche GPS…");
            line(dc, h * 57 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Uhr ans Fenster halten");
            if (cabinTxt.length() > 0) {
                line(dc, h * 70 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, cabinTxt);
            }
            return;
        }

        var rest = distTo(_to);
        var total = Airports.distanceKm(_from, _to);
        var kmh = (_speed * 3.6).toNumber();

        line(dc, h * 38 / 100, Graphics.FONT_LARGE, Graphics.COLOR_YELLOW,
             rest >= 0 ? rest + " km" : "Ziel unbekannt");
        if (rest >= 0 && total > 0) {
            var pct = 100 - (rest * 100 / total);
            if (pct < 0) { pct = 0; }
            if (pct > 100) { pct = 100; }
            // Fortschrittsbalken
            var w = dc.getWidth() * 60 / 100;
            var x = (dc.getWidth() - w) / 2;
            var y = h * 48 / 100;
            dc.setColor(Graphics.COLOR_DK_GRAY, Graphics.COLOR_TRANSPARENT);
            dc.fillRoundedRectangle(x, y, w, 8, 4);
            dc.setColor(Graphics.COLOR_BLUE, Graphics.COLOR_TRANSPARENT);
            dc.fillRoundedRectangle(x, y, w * pct / 100, 8, 4);
        }

        var spd = kmh + " km/h";
        if (_alt != null) {
            spd += " | " + ((_alt as Float) / 1000.0).format("%.1f") + " km";
        }
        line(dc, h * 58 / 100, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, spd);

        // Ankunftsschätzung bei Reisegeschwindigkeit
        if (rest >= 0 && kmh > 200) {
            var eta = Time.now().value() + rest * 3600 / kmh;
            var destT = "";
            var w2 = Weather.cached(_to);
            if (w2 != null && w2["off"] instanceof Number) {
                destT = RLData.hhmm(eta + (w2["off"] as Number)) + " " + _to;
            } else {
                var info = Gregorian.info(new Time.Moment(eta), Time.FORMAT_SHORT);
                destT = RLData.two(info.hour as Number) + ":" + RLData.two(info.min as Number) + " hier";
            }
            line(dc, h * 69 / 100, Graphics.FONT_SMALL, Graphics.COLOR_GREEN, "Ankunft ca. " + destT);
        }

        if (cabinTxt.length() > 0) {
            line(dc, h * 79 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, cabinTxt);
        }
        var age = Time.now().value() - _fixAt;
        line(dc, h * 88 / 100, Graphics.FONT_XTINY,
             (_quality >= 3 && age < 30) ? Graphics.COLOR_DK_GRAY : Graphics.COLOR_ORANGE,
             (age < 30) ? "GPS ok" : "GPS vor " + (age / 60) + " min");
    }

    private function line(dc as Graphics.Dc, y as Number, font as Graphics.FontType,
                          color as Graphics.ColorType, text as String) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(dc.getWidth() / 2, y, font, text,
                    Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}
