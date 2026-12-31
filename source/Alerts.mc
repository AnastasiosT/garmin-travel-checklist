import Toybox.Background;
import Toybox.Lang;
import Toybox.System;
import Toybox.Time;

// Boarding-Erinnerungen: 60/30/15/5 Minuten vor Boarding.
// Boarding = Abflug (inkl. Verspätung) minus 30 min (Europa) bzw. 45 min (Langstrecke).
(:background)
module Alerts {

    function boardMin(seg as Dictionary) as Number {
        return Airports.isLongHaul(seg[:route] as String) ? 45 : 30;
    }

    // Boarding-Zeit inkl. gemeldeter Verspätung (UTC-Epoch), null ohne Abflugzeit
    function boarding(seg as Dictionary) as Number? {
        var dep = RLData.effDep(seg);
        return (dep == null) ? null : (dep as Number) - boardMin(seg) * 60;
    }

    // Nächste Erinnerung nach 'after' (UTC-Epoch): [zeit, text] oder null
    function next(after as Number) as Array? {
        var offs = [60, 30, 15, 5];
        var segs = RLData.segments();
        var best = null;
        var text = "";
        for (var i = 0; i < segs.size(); i++) {
            var s = segs[i];
            var board = boarding(s);
            if (board == null || s[:noTime] == true || RLData.isCancelled(s)) {
                continue;
            }
            var name = (s[:flight] as String) + " " + (s[:route] as String);
            for (var k = 0; k < offs.size(); k++) {
                var t = (board as Number) - offs[k] * 60;
                if (t > after && (best == null || t < (best as Number))) {
                    best = t;
                    var seat = s[:seat] as String;
                    text = "Boarding in " + offs[k] + " min\n" + name
                         + (seat.length() > 0 ? "\nSitz " + seat : "");
                }
            }
            // Eine Verspätung kann schrumpfen: zur ursprünglichen Zeit einmal erinnern
            var delay = RLData.depDelay(s);
            if (delay > 0) {
                var t0 = (board as Number) - (delay + 60) * 60;
                if (t0 > after && (best == null || t0 < (best as Number))) {
                    best = t0;
                    text = name + "\nVerspätet +" + delay + " min\nStatus neu laden";
                }
            }
        }
        return (best == null) ? null : [best, text];
    }

    function schedule() as Void {
        if (!(Toybox has :Background)) {
            return;
        }
        var n = next(Time.now().value() + 30);
        if (n == null) {
            Background.deleteTemporalEvent();
            Log.i("Alarm: keiner geplant");
            return;
        }
        Background.registerForTemporalEvent(new Time.Moment(n[0] as Number));
        Log.i("Alarm geplant " + RLData.hhmm((n[0] as Number) + RLData.parseOffset(RLData.prop("HomeTz"))) + " " + n[1]);
    }
}

(:background)
class BgService extends System.ServiceDelegate {

    function initialize() {
        ServiceDelegate.initialize();
    }

    function onTemporalEvent() as Void {
        var now = Time.now().value();
        // die Erinnerung, die gerade fällig war (bis 6 min Verspätung)
        var cur = Alerts.next(now - 360);
        if (cur != null && (cur[0] as Number) <= now + 60) {
            Log.i("Alarm ausgelöst: " + cur[1]);
            Background.requestApplicationWake(cur[1] as String);
        }
        Alerts.schedule();
        Background.exit(null);
    }
}
