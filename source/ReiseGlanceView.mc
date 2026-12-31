import Toybox.Graphics;
import Toybox.Lang;
import Toybox.Time;
import Toybox.WatchUi;

// Kurzansicht in der Widget-Leiste:
// Flug innerhalb 14 Tagen -> Strecke + Countdown (+ Verspätung), sonst Fortschritt Liste 1
(:glance)
class ReiseGlanceView extends WatchUi.GlanceView {

    function initialize() {
        GlanceView.initialize();
    }

    function onUpdate(dc as Graphics.Dc) as Void {
        var line1 = "";
        var line2 = "";

        var segs = RLData.segments();
        var idx = RLData.nextSegment(segs);
        if (idx >= 0) {
            var s = segs[idx];
            var diff = (s[:dep] as Number) - Time.now().value();
            if (diff < 14 * 86400 && s[:noTime] != true) {
                var route = s[:route] as String;
                line1 = route.length() > 0 ? route : (s[:flight] as String);
                line2 = "Abflug in " + RLData.countdown(diff);
                var live = RLData.liveStatus(s[:slot] as Number);
                if (live != null && live["date"] != null
                    && live["date"].toString().equals(RLData.isoDate((s[:dep] as Number) + (s[:tz] as Number)))
                    && live["delay"] != null) {
                    var d = live["delay"].toString();
                    if (d.length() > 0 && !d.equals("0")) {
                        line2 += " (+" + d + ")";
                    }
                }
            }
        }

        if (line1.length() == 0) {
            line1 = RLData.listName(0);
            var p = RLData.progress(0);
            line2 = p[0] + "/" + p[1] + " erledigt";
        }

        var h = dc.getHeight();
        dc.setColor(Graphics.COLOR_WHITE, Graphics.COLOR_TRANSPARENT);
        dc.drawText(18, h / 4, Graphics.FONT_GLANCE, line1,
                    Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
        dc.setColor(Graphics.COLOR_LT_GRAY, Graphics.COLOR_TRANSPARENT);
        dc.drawText(18, h * 3 / 4, Graphics.FONT_GLANCE, line2,
                    Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}
