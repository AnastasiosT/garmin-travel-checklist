import Toybox.Graphics;
import Toybox.Lang;
import Toybox.Time;
import Toybox.Timer;
import Toybox.WatchUi;

// Umstieg: zwei Flüge, bei denen der zweite dort startet, wo der erste landet.
// Braucht die Flugdauer aus dem Reise-Import.
module Connection {

    // [ankommender Flug, Anschlussflug] des nächsten Umstiegs oder null
    function find() as Array<Dictionary>? {
        var segs = RLData.segments();
        var now = Time.now().value();
        for (var i = 0; i + 1 < segs.size(); i++) {
            var a = segs[i];
            var b = segs[i + 1];
            if (a[:dep] == null || a[:dur] == null || b[:dep] == null || b[:noTime] == true) {
                continue;
            }
            var to = Airports.ends(a[:route] as String)[1];
            if (to.length() == 0 || !to.equals(Airports.ends(b[:route] as String)[0])) {
                continue;
            }
            var gap = (b[:dep] as Number) - (a[:dep] as Number) - (a[:dur] as Number) * 60;
            if (gap > 0 && gap < 86400 && (RLData.effDep(b) as Number) > now) {
                return [a, b] as Array<Dictionary>;
            }
        }
        return null;
    }

    function airport(c as Array<Dictionary>) as String {
        return Airports.ends(c[1][:route] as String)[0];
    }

    // Sekunden von der Landung (oder jetzt, wenn schon gelandet) bis zum Boarding
    function slack(c as Array<Dictionary>) as Number {
        var from = RLData.effArr(c[0]) as Number;
        var now = Time.now().value();
        if (now > from) {
            from = now;
        }
        return (Alerts.boarding(c[1]) as Number) - from;
    }

    // Weniger Zeit als bis zum Abflug heißt: Anschluss verpasst
    function missed(c as Array<Dictionary>) as Boolean {
        return (RLData.effDep(c[1]) as Number) <= (RLData.effArr(c[0]) as Number);
    }

    function label(c as Array<Dictionary>) as String {
        if (missed(c)) {
            return "Anschluss verpasst";
        }
        var s = slack(c);
        return (s > 0) ? RLData.countdown(s) + " bis Boarding" : "Boarding läuft";
    }
}

class ConnectionView extends WatchUi.View {
    private var _timer as Timer.Timer?;
    private var _msg as String = "";
    private var _loading as Boolean = false;
    private var _fetcher as LiveFetcher? = null;
    private var _queue as Array<Dictionary> = [] as Array<Dictionary>;

    function initialize() {
        View.initialize();
    }

    function onShow() as Void {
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

    // Lädt den ankommenden Flug (solange er noch nicht gelandet ist) und den Anschluss
    function load() as Void {
        var c = Connection.find();
        if (c == null || _loading) {
            return;
        }
        var now = Time.now().value();
        _queue = [] as Array<Dictionary>;
        if ((RLData.effArr(c[0]) as Number) > now && (c[0][:dep] as Number) - now < 24 * 3600) {
            _queue.add(c[0]);
        }
        if ((c[1][:dep] as Number) - now < 24 * 3600) {
            _queue.add(c[1]);
        }
        if (_queue.size() == 0) {
            _msg = "Live ab 24 h vorher";
            WatchUi.requestUpdate();
            return;
        }
        _msg = "";
        loadNext();
    }

    private function loadNext() as Void {
        while (_queue.size() > 0) {
            var s = _queue[0];
            _queue = _queue.slice(1, null) as Array<Dictionary>;
            _fetcher = new LiveFetcher(method(:onLive));
            var err = (_fetcher as LiveFetcher).start(s);
            if (err == null) {
                _loading = true;
                WatchUi.requestUpdate();
                return;
            }
            _msg = err;
        }
        _loading = false;
        WatchUi.requestUpdate();
    }

    function onLive(live as Dictionary?, err as String?) as Void {
        if (live == null) {
            _msg = (err == null) ? "Fehler" : err;
        }
        loadNext();
    }

    function onUpdate(dc as Graphics.Dc) as Void {
        dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
        dc.clear();
        var h = dc.getHeight();
        var c = Connection.find();
        if (c == null) {
            line(dc, h / 2, Graphics.FONT_SMALL, Graphics.COLOR_WHITE, "Kein Umstieg");
            return;
        }
        var a = c[0];
        var b = c[1];
        var tz = b[:tz] as Number;
        var arr = RLData.effArr(a) as Number;
        var board = Alerts.boarding(b) as Number;
        var slack = Connection.slack(c);

        line(dc, h * 12 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, "Umstieg");
        line(dc, h * 22 / 100, Graphics.FONT_MEDIUM, Graphics.COLOR_WHITE, Connection.airport(c));

        var late = RLData.delayMinutes(RLData.liveFor(a));
        line(dc, h * 33 / 100, Graphics.FONT_XTINY, late > 0 ? Graphics.COLOR_ORANGE : Graphics.COLOR_LT_GRAY,
             (a[:flight] as String) + " an " + RLData.hhmm(arr + tz) + (late > 0 ? " (+" + late + ")" : ""));

        var big = "";
        var hint = "bis Boarding";
        var color = Graphics.COLOR_GREEN;
        if (RLData.isCancelled(a) || RLData.isCancelled(b)) {
            big = "Gestrichen";
            hint = RLData.isCancelled(b) ? (b[:flight] as String) : (a[:flight] as String);
            color = Graphics.COLOR_RED;
        } else if (Connection.missed(c)) {
            big = "Verpasst";
            hint = "Airline ansprechen";
            color = Graphics.COLOR_RED;
        } else if (slack <= 0) {
            big = "Boarding";
            hint = "Abflug " + RLData.hhmm((RLData.effDep(b) as Number) + tz);
            color = Graphics.COLOR_RED;
        } else {
            big = RLData.countdown(slack);
            if (slack < 20 * 60) {
                color = Graphics.COLOR_RED;
            } else if (slack < 40 * 60) {
                color = Graphics.COLOR_ORANGE;
            }
        }
        line(dc, h * 45 / 100, Graphics.FONT_LARGE, color, big);
        line(dc, h * 55 / 100, Graphics.FONT_XTINY, Graphics.COLOR_LT_GRAY, hint);

        line(dc, h * 66 / 100, Graphics.FONT_SMALL, Graphics.COLOR_WHITE,
             (b[:flight] as String) + " > " + Airports.ends(b[:route] as String)[1]);
        var gate = b[:gate] as String;
        var live = RLData.liveFor(b);
        if (live != null && live["gate"] != null && live["gate"].toString().length() > 0) {
            gate = live["gate"].toString();
        }
        line(dc, h * 76 / 100, Graphics.FONT_SMALL, Graphics.COLOR_WHITE,
             (gate.length() > 0 ? "Gate " + gate + " | " : "") + RLData.hhmm(board + tz));

        var foot = "Tippen: Live-Status";
        if (_loading) {
            foot = "Lade Status…";
        } else if (_msg.length() > 0) {
            foot = _msg;
        }
        line(dc, h * 87 / 100, Graphics.FONT_XTINY,
             (_msg.length() > 0 && !_loading) ? Graphics.COLOR_ORANGE : Graphics.COLOR_DK_GRAY, foot);
    }

    private function line(dc as Graphics.Dc, y as Number, font as Graphics.FontType,
                          color as Graphics.ColorType, text as String) as Void {
        dc.setColor(color, Graphics.COLOR_TRANSPARENT);
        dc.drawText(dc.getWidth() / 2, y, font, text,
                    Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}

class ConnectionDelegate extends WatchUi.BehaviorDelegate {
    private var _view as ConnectionView;

    function initialize(view as ConnectionView) {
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
