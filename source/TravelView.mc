import Toybox.Application;
import Toybox.Attention;
import Toybox.Communications;
import Toybox.Graphics;
import Toybox.Lang;
import Toybox.PersistedContent;
import Toybox.System;
import Toybox.Time;
import Toybox.Time.Gregorian;
import Toybox.Timer;
import Toybox.WatchUi;

class TravelView extends WatchUi.View {
    private var _segs as Array<Dictionary> = [] as Array<Dictionary>;
    private var _idx as Number = 0;
    private var _timer as Timer.Timer?;
    private var _msg as String = "";     // Lade-/Fehlermeldung
    private var _loading as Boolean = false;
    private var _fetcher as LiveFetcher? = null;
    private var _fetchSlot as Number = 0;

    function initialize() {
        View.initialize();
        _segs = MainMenu.upcomingSegments();
        var n = RLData.nextSegment(_segs);
        if (n >= 0) {
            _idx = n;
        } else if (_segs.size() > 0) {
            _idx = _segs.size() - 1;
        }
    }

    function onShow() as Void {
        _segs = MainMenu.upcomingSegments();
        if (_idx >= _segs.size()) {
            _idx = 0;
        }
        _timer = new Timer.Timer();
        (_timer as Timer.Timer).start(method(:tick), 30000, true);
    }

    function onHide() as Void {
        if (_timer != null) {
            (_timer as Timer.Timer).stop();
            _timer = null;
        }
    }

    function tick() as Void {
        WatchUi.requestUpdate();
    }

    function next() as Void {
        if (_idx < _segs.size() - 1) {
            _idx++;
            _msg = "";
            WatchUi.requestUpdate();
        }
    }

    function prev() as Void {
        if (_idx > 0) {
            _idx--;
            _msg = "";
            WatchUi.requestUpdate();
        }
    }

    // ---------- Live-Status ----------

    function loadStatus() as Void {
        if (_segs.size() == 0 || _loading) {
            return;
        }
        var s = _segs[_idx];
        var depT = s[:dep];
        if (depT != null && (depT as Number) - Time.now().value() > 24 * 3600) {
            _msg = "Live ab 24 h vorher";
            WatchUi.requestUpdate();
            return;
        }
        _fetchSlot = s[:slot] as Number;
        _fetcher = new LiveFetcher(self);
        var err = (_fetcher as LiveFetcher).start(s);
        if (err != null) {
            _msg = err;
        } else {
            _loading = true;
            _msg = "Lade Status…";
        }
        WatchUi.requestUpdate();
    }

    // Callback vom LiveFetcher
    function onLive(live as Dictionary?, err as String?) as Void {
        _loading = false;
        _fetcher = null;
        if (live != null) {
            Log.i("Status ok: " + live["state"] + " " + live["status"] + " Gate " + live["gate"] + " +" + live["delay"]);
            Application.Storage.setValue("live" + _fetchSlot, live as Dictionary<String, String or Number>);
            _msg = "";
            if (Attention has :vibrate) {
                Attention.vibrate([new Attention.VibeProfile(50, 150)]);
            }
        } else {
            _msg = (err == null) ? "Fehler" : err;
            Log.i("Status-Fehler: " + _msg);
        }
        WatchUi.requestUpdate();
    }

    private function statusText(s as String) as String {
        // aviationstack
        if (s.equals("scheduled")) { return "Planmäßig"; }
        if (s.equals("active")) { return "In der Luft"; }
        if (s.equals("landed")) { return "Gelandet"; }
        if (s.equals("cancelled")) { return "Gestrichen"; }
        if (s.equals("diverted")) { return "Umgeleitet"; }
        if (s.equals("incident")) { return "Zwischenfall"; }
        // Schiphol
        if (s.equals("SCH")) { return "Planmäßig"; }
        if (s.equals("DEL")) { return "Verspätet"; }
        if (s.equals("WIL")) { return "Warten in Lounge"; }
        if (s.equals("GTO")) { return "Gate offen"; }
        if (s.equals("BRD")) { return "Boarding"; }
        if (s.equals("GCL")) { return "Gate schließt"; }
        if (s.equals("GTD")) { return "Gate zu"; }
        if (s.equals("DEP")) { return "Abgeflogen"; }
        if (s.equals("CNX")) { return "Gestrichen"; }
        if (s.equals("GCH")) { return "Gatewechsel"; }
        if (s.equals("TOM")) { return "Morgen"; }
        if (s.equals("AIR")) { return "In der Luft"; }
        if (s.equals("EXP")) { return "Landung erwartet"; }
        if (s.equals("FIR")) { return "Im Anflug"; }
        if (s.equals("LND")) { return "Gelandet"; }
        if (s.equals("FIB")) { return "Erstes Gepäck"; }
        if (s.equals("ARR")) { return "Angekommen"; }
        if (s.equals("DIV")) { return "Umgeleitet"; }
        return s;
    }

    // ---------- Zeichnen ----------

    function onUpdate(dc as Graphics.Dc) as Void {
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
        dc.clear();
        var h = dc.getHeight();

        if (_segs.size() == 0) {
            line(dc, h * 40 / 100, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, "Keine anstehenden Flüge");
            line(dc, h * 58 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY,
                 "In Garmin Connect unter\nApp-Einstellungen eintragen");
            return;
        }

        var s = _segs[_idx];
        var now = Time.now().value();
        var live = RLData.liveStatus(s[:slot] as Number);
        if (live != null && s[:dep] != null) {
            var want = RLData.isoDate((s[:dep] as Number) + (s[:tz] as Number));
            if (live["date"] == null || !live["date"].toString().equals(want)) {
                live = null;
            }
        }

        // Kopf
        line(dc, h * 12 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY,
             "Flug " + (_idx + 1) + "/" + _segs.size());
        var route = s[:route] as String;
        line(dc, h * 22 / 100, Graphics.FONT_MEDIUM, Graphics.COLOR_WHITE,
             route.length() > 0 ? route : (s[:flight] as String));
        line(dc, h * 32 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY,
             join(s[:flight] as String, s[:depText] as String));

        // Countdown
        var cd = "Zeit fehlt";
        var cdColor = Graphics.COLOR_YELLOW;
        if (s[:noTime] == true) {
            cd = "Zeit fehlt";
            cdColor = Graphics.COLOR_LT_GRAY;
        } else if (s[:dep] != null) {
            var diff = (s[:dep] as Number) - now;
            if (diff > 0) {
                cd = RLData.countdown(diff);
                if (diff < 3600) { cdColor = Graphics.COLOR_ORANGE; }
            } else {
                cd = "Abgeflogen";
                cdColor = Graphics.COLOR_LT_GRAY;
            }
        }
        line(dc, h * 44 / 100, Graphics.FONT_LARGE, cdColor, cd);

        // Live-Status
        var gate = s[:gate] as String;
        var stamp = "Tippen: Live-Status";
        if (live != null) {
            var raw = (live["state"] != null && live["state"].toString().length() > 0)
                ? live["state"].toString()
                : (live["status"] == null ? "" : live["status"].toString());
            var st = statusText(raw);
            var color = Graphics.COLOR_GREEN;
            var delay = live["delay"].toString();
            var stLine = st;
            if (delay.length() > 0 && !delay.equals("0")) {
                stLine = "+" + delay + " min";
                if (live["est"].toString().length() > 0) {
                    stLine += " | " + live["est"].toString();
                }
                color = Graphics.COLOR_ORANGE;
            }
            if (st.equals("Boarding") || st.equals("Gate offen") || st.equals("Gate schließt")) {
                stLine = st;
                color = Graphics.COLOR_GREEN;
            }
            if (st.equals("Gatewechsel")) {
                stLine = st;
                color = Graphics.COLOR_ORANGE;
            }
            if (st.equals("Gestrichen") || st.equals("Umgeleitet") || st.equals("Zwischenfall")) {
                stLine = st;
                color = Graphics.COLOR_RED;
            }
            line(dc, h * 55 / 100, Graphics.FONT_SMALL, color, stLine);
            if (live["gate"].toString().length() > 0) {
                gate = live["gate"].toString();
            }
            if (live["term"].toString().length() > 0) {
                gate = (gate.length() > 0)
                    ? "T" + live["term"].toString() + " " + gate
                    : "TERM:" + live["term"].toString();
            }
            stamp = "Stand " + localHHMM(live["t"] as Number);
            if (live["belt"].toString().length() > 0) {
                stamp += " | Band " + live["belt"].toString();
            }
        }

        // Gate / Sitz / Code
        var gs = "";
        var arrival = (live != null && live["dir"] != null && live["dir"].toString().equals("A"));
        if (gate.find("TERM:") == 0) {
            var t = gate.substring(5, gate.length());
            gs = "Terminal " + (t == null ? "" : t);
        } else if (gate.length() > 0) {
            gs = (arrival ? "Ank.-Gate " : "Gate ") + gate;
        }
        var seat = s[:seat] as String;
        if (seat.length() > 0) { gs = join(gs, "Sitz " + seat); }
        if (gs.length() > 0) {
            line(dc, h * 64 / 100, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, gs);
        }
        var booking = (s[:pnr] != null && (s[:pnr] as String).length() > 0)
            ? s[:pnr] as String
            : RLData.trim(RLData.prop("Booking"));
        if (booking.length() > 0) {
            line(dc, h * 72 / 100, Graphics.FONT_XTINY, Graphics.COLOR_WHITE, "Code " + booking);
        }

        // Uhrzeiten
        var ct = System.getClockTime();
        var here = RLData.two(ct.hour) + ":" + RLData.two(ct.min);
        var homeTz = RLData.trim(RLData.prop("HomeTz"));
        var times = "Ortszeit " + here;
        var home = (homeTz.length() > 0) ? RLData.hhmm(now + RLData.parseOffset(homeTz)) : here;
        var dest = Airports.ends(route)[1];
        var destT = Weather.destTime(dest);
        if (destT.length() > 0 && !destT.equals(here)) {
            times = "Hier " + here + " | " + dest + " " + destT;
        } else if (!home.equals(here)) {
            times = "Hier " + here + " | Heim " + home;
        }
        line(dc, h * 79 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, times);

        // Fußzeile: Meldung oder Stand
        line(dc, h * 87 / 100, Graphics.FONT_XTINY,
             _msg.length() > 0 ? Graphics.COLOR_ORANGE : Graphics.COLOR_DK_GRAY,
             _msg.length() > 0 ? _msg : stamp);
    }

    private function localHHMM(epoch as Number) as String {
        var info = Gregorian.info(new Time.Moment(epoch), Time.FORMAT_SHORT);
        return RLData.two(info.hour as Number) + ":" + RLData.two(info.min as Number);
    }

    private function join(a as String, b as String) as String {
        if (a.length() == 0) { return b; }
        if (b.length() == 0) { return a; }
        return a + " | " + b;
    }

    private function line(dc as Graphics.Dc, y as Number, font as Graphics.FontType,
                          color as Graphics.ColorType, text as String) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(dc.getWidth() / 2, y, font, text,
                    Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}

// Tasten: hoch/runter = Flug wechseln, Start = Status laden, Zurück = Menü
// Touch: wischen = Flug wechseln, tippen = Status laden
class TravelDelegate extends WatchUi.BehaviorDelegate {
    private var _view as TravelView;

    function initialize(view as TravelView) {
        BehaviorDelegate.initialize();
        _view = view;
    }

    function onNextPage() as Boolean {
        _view.next();
        return true;
    }

    function onPreviousPage() as Boolean {
        _view.prev();
        return true;
    }

    function onSelect() as Boolean {
        _view.loadStatus();
        return true;
    }

    function onTap(evt as WatchUi.ClickEvent) as Boolean {
        _view.loadStatus();
        return true;
    }
}
