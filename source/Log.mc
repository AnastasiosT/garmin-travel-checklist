import Toybox.Lang;
import Toybox.System;
import Toybox.Time;
import Toybox.Time.Gregorian;

// Logausgabe. Auf der Uhr landet sie in GARMIN\APPS\LOGS\REISELISTEN.TXT,
// wenn die Datei vorher (leer) angelegt wurde. Im Simulator in der Debug-Konsole.
(:background)
module Log {
    function i(msg as String) as Void {
        var t = Gregorian.info(Time.now(), Time.FORMAT_SHORT);
        System.println(
            (t.day as Number).format("%02d") + "." + (t.month as Number).format("%02d") + " "
            + (t.hour as Number).format("%02d") + ":" + (t.min as Number).format("%02d") + ":"
            + (t.sec as Number).format("%02d") + " " + msg);
    }
}
