import Toybox.Application;
import Toybox.Lang;
import Toybox.Time;
import Toybox.Time.Gregorian;

// Daten- und Hilfsfunktionen, auch im Glance verfügbar
(:glance, :background)
module RLData {
    const LIST_COUNT = 3;
    const SEG_COUNT = 8;

    // ---------- Allgemein ----------

    function prop(key as String) as String {
        var v = Application.Properties.getValue(key);
        if (v == null) {
            return "";
        }
        return v.toString();
    }

    function trim(s as String) as String {
        var c = s.toCharArray();
        var a = 0;
        var b = c.size();
        while (a < b && c[a] == ' ') {
            a++;
        }
        while (b > a && c[b - 1] == ' ') {
            b--;
        }
        var r = s.substring(a, b);
        return (r == null) ? "" : r;
    }

    // Mit find/substring statt zeichenweise, damit lange Importe die Uhr nicht ausbremsen
    function split(s as String, sep as Char) as Array<String> {
        var out = [] as Array<String>;
        var sepText = sep.toString();
        var rest = s;
        var i = rest.find(sepText);
        while (i != null) {
            out.add(sub(rest, 0, i as Number));
            rest = sub(rest, (i as Number) + 1, rest.length());
            i = rest.find(sepText);
        }
        out.add(rest);
        return out;
    }

    function two(n as Number) as String {
        return n.format("%02d");
    }

    // ---------- Reise-Import ----------
    // Text von der Handy-Seite (web/index.html), Datensätze mit | getrennt, Felder mit ;
    // Flug:  Flugnummer;Strecke;JJJJ-MM-TT HH:MM;UTC-Versatz;Gate;Sitz;Code;Dauer in min;Koordinaten
    //        Koordinaten "lat,lon,lat,lon" (Start, Ziel), nur für Flughäfen außerhalb von Airports.mc
    // Liste: *;Name;Eintrag,Eintrag,...

    var _tripRaw as String = "";
    var _tripRecs as Array<Array<String> > = [] as Array<Array<String> >;

    function tripRecords() as Array<Array<String> > {
        var raw = trim(prop("Trip"));
        if (!raw.equals(_tripRaw)) {
            var recs = [] as Array<Array<String> >;
            if (raw.length() > 0) {
                var parts = split(raw, '|');
                for (var i = 0; i < parts.size(); i++) {
                    recs.add(split(parts[i], ';'));
                }
            }
            _tripRecs = recs;
            _tripRaw = raw;
        }
        return _tripRecs;
    }

    function isListRecord(f as Array<String>) as Boolean {
        return f.size() >= 3 && trim(f[0]).equals("*");
    }

    // Koordinaten eines Flughafens aus dem Import, null wenn nicht enthalten
    function tripCoords(iata as String) as Array<Float>? {
        var recs = tripRecords();
        for (var i = 0; i < recs.size(); i++) {
            var f = recs[i];
            if (isListRecord(f) || f.size() < 9) {
                continue;
            }
            var route = trim(f[1]);
            var c = split(f[8], ',');
            if (route.length() < 7 || c.size() < 4) {
                continue;
            }
            var k = -1;
            if (sub(route, 0, 3).equals(iata)) {
                k = 0;
            } else if (sub(route, route.length() - 3, route.length()).equals(iata)) {
                k = 2;
            }
            if (k >= 0) {
                var lat = c[k].toFloat();
                var lon = c[k + 1].toFloat();
                if (lat != null && lon != null) {
                    return [lat, lon] as Array<Float>;
                }
            }
        }
        return null;
    }

    // ---------- Checklisten ----------

    // Importierte Listen ersetzen die Listen aus den Einzelfeldern
    function importedLists() as Array<Array<String> > {
        var out = [] as Array<Array<String> >;
        var recs = tripRecords();
        for (var i = 0; i < recs.size(); i++) {
            if (isListRecord(recs[i])) {
                out.add(recs[i]);
            }
        }
        return out;
    }

    function listName(i as Number) as String {
        var imp = importedLists();
        var n = "";
        if (imp.size() > 0) {
            n = (i < imp.size()) ? trim(imp[i][1]) : "";
        } else {
            n = trim(prop("List" + (i + 1) + "Name"));
        }
        return (n.length() == 0) ? ("Liste " + (i + 1)) : n;
    }

    function listItems(i as Number) as Array<String> {
        var imp = importedLists();
        var text = "";
        if (imp.size() > 0) {
            text = (i < imp.size()) ? imp[i][2] : "";
        } else {
            text = prop("List" + (i + 1) + "Items");
        }
        var raw = split(text, ',');
        var out = [] as Array<String>;
        for (var k = 0; k < raw.size(); k++) {
            var t = trim(raw[k]);
            if (t.length() > 0) {
                out.add(t);
            }
        }
        return out;
    }

    function checkedMap(i as Number) as Dictionary {
        var d = Application.Storage.getValue("chk" + i);
        if (d instanceof Dictionary) {
            return d;
        }
        return {};
    }

    function setChecked(i as Number, item as String, checked as Boolean) as Void {
        var d = checkedMap(i);
        if (checked) {
            d.put(item, true);
        } else {
            d.remove(item);
        }
        Application.Storage.setValue("chk" + i, d as Dictionary<String, Boolean>);
    }

    function resetList(i as Number) as Void {
        Application.Storage.deleteValue("chk" + i);
    }

    // [erledigt, gesamt]
    function progress(i as Number) as Array<Number> {
        var items = listItems(i);
        var map = checkedMap(i);
        var done = 0;
        for (var k = 0; k < items.size(); k++) {
            if (map.hasKey(items[k])) {
                done++;
            }
        }
        return [done, items.size()];
    }

    // ---------- Reise ----------

    // "+1", "-5", "+5.5", "+5:30" -> Sekunden
    function parseOffset(s as String) as Number {
        s = trim(s);
        if (s.length() == 0) {
            return 0;
        }
        var sign = 1;
        var first = s.toCharArray()[0];
        if (first == '-' || first == '+') {
            if (first == '-') {
                sign = -1;
            }
            var rest = s.substring(1, s.length());
            s = (rest == null) ? "" : rest;
        }
        var parts = split(s, ':');
        var h = parts[0].toFloat();
        if (h == null) {
            return 0;
        }
        var sec = (h * 3600).toNumber();
        if (parts.size() > 1) {
            var m = parts[1].toNumber();
            if (m != null) {
                sec += m * 60;
            }
        }
        return sign * sec;
    }

    // "14.11.2026 06:00" oder "2026-11-14 06:00" (Ortszeit) -> UTC-Epoch
    function parseDep(dep as String, tz as String) as Number? {
        var parts = split(trim(dep), ' ');
        if (parts.size() < 2) {
            return null;
        }
        var dateStr = parts[0];
        var timeStr = parts[parts.size() - 1];
        var y = null;
        var mo = null;
        var d = null;
        if (dateStr.find(".") != null) {
            var dp1 = split(dateStr, '.');
            if (dp1.size() < 3) {
                return null;
            }
            d = dp1[0].toNumber();
            mo = dp1[1].toNumber();
            y = dp1[2].toNumber();
        } else {
            var dp2 = split(dateStr, '-');
            if (dp2.size() < 3) {
                return null;
            }
            y = dp2[0].toNumber();
            mo = dp2[1].toNumber();
            d = dp2[2].toNumber();
        }
        var tp = split(timeStr, ':');
        if (tp.size() < 2) {
            return null;
        }
        var hh = tp[0].toNumber();
        var mm = tp[1].toNumber();
        if (y == null || mo == null || d == null || hh == null || mm == null) {
            return null;
        }
        if (y < 100) {
            y += 2000;
        }
        var m = Gregorian.moment({
            :year => y, :month => mo, :day => d,
            :hour => hh, :minute => mm, :second => 0
        });
        return m.value() - parseOffset(tz);
    }

    function makeSeg(slot as Number, flight as String, route as String, depText as String,
                     tz as String, gate as String, seat as String, pnr as String) as Dictionary {
        return {
            :slot => slot,
            :flight => flight,
            :route => route,
            :depText => depText,
            :tz => parseOffset(tz),
            :dep => parseDep(depText, tz),
            :gate => gate,
            :seat => seat,
            :pnr => pnr,
            :dur => null,
            :noTime => false
        };
    }

    // Flüge aus dem Reise-Import
    function importedSegments() as Array<Dictionary> {
        var out = [] as Array<Dictionary>;
        var recs = tripRecords();
        for (var i = 0; i < recs.size() && out.size() < SEG_COUNT; i++) {
            var f = recs[i];
            if (isListRecord(f) || f.size() < 4) {
                continue;
            }
            var seg = makeSeg(out.size() + 1, trim(f[0]), trim(f[1]), trim(f[2]), trim(f[3]),
                              field(f, 4), field(f, 5), field(f, 6));
            var dur = field(f, 7).toNumber();
            if (dur != null && dur > 0) {
                seg.put(:dur, dur);
            }
            out.add(seg);
        }
        return out;
    }

    function field(f as Array<String>, i as Number) as String {
        return (i < f.size()) ? trim(f[i]) : "";
    }

    // Flüge aus den Einzelfeldern Seg1..Seg8
    function manualSegments() as Array<Dictionary> {
        var out = [] as Array<Dictionary>;
        for (var i = 1; i <= SEG_COUNT; i++) {
            var p = "Seg" + i;
            var flight = trim(prop(p + "Flight"));
            var route = trim(prop(p + "Route"));
            if (flight.length() == 0 && route.length() == 0) {
                continue;
            }
            out.add(makeSeg(i, flight, route, trim(prop(p + "Dep")), prop(p + "Tz"),
                            trim(prop(p + "Gate")), trim(prop(p + "Seat")), ""));
        }
        return out;
    }

    // Der Import ersetzt die Einzelfelder, sobald er mindestens einen Flug enthält
    function segments() as Array<Dictionary> {
        var out = importedSegments();
        if (out.size() == 0) {
            out = manualSegments();
        }
        applyBcbp(out);

        // nach Abflug sortieren (ohne Zeit ans Ende)
        for (var a = 1; a < out.size(); a++) {
            var cur = out[a];
            var b = a - 1;
            while (b >= 0 && later(out[b], cur)) {
                out[b + 1] = out[b];
                b--;
            }
            out[b + 1] = cur;
        }
        return out;
    }

    function later(x as Dictionary, y as Dictionary) as Boolean {
        var dx = x[:dep];
        var dy = y[:dep];
        if (dx == null) { return dy != null; }
        if (dy == null) { return false; }
        return (dx as Number) > (dy as Number);
    }

    // Index des nächsten noch nicht abgeflogenen Segments (mit Verspätung), sonst -1
    function nextSegment(segs as Array<Dictionary>) as Number {
        var now = Time.now().value();
        for (var i = 0; i < segs.size(); i++) {
            var dep = effDep(segs[i]);
            if (dep != null && (dep as Number) > now) {
                return i;
            }
        }
        return -1;
    }

    function countdown(sec as Number) as String {
        if (sec >= 86400) {
            return (sec / 86400) + " T " + ((sec % 86400) / 3600) + " h";
        }
        if (sec >= 3600) {
            return (sec / 3600) + " h " + ((sec % 3600) / 60) + " min";
        }
        return ((sec + 59) / 60) + " min";
    }

    // UTC-Epoch -> "HH:MM"
    function hhmm(epoch as Number) as String {
        var info = Gregorian.utcInfo(new Time.Moment(epoch), Time.FORMAT_SHORT);
        return two(info.hour as Number) + ":" + two(info.min as Number);
    }

    // UTC-Epoch + Versatz -> "YYYY-MM-DD"
    function isoDate(epoch as Number) as String {
        var info = Gregorian.utcInfo(new Time.Moment(epoch), Time.FORMAT_SHORT);
        return (info.year as Number).format("%04d") + "-" + two(info.month as Number) + "-" + two(info.day as Number);
    }

    // UTC-Epoch -> "YYYY-MM-DDTHH:MM:SSZ"
    function isoUtc(epoch as Number) as String {
        var info = Gregorian.utcInfo(new Time.Moment(epoch), Time.FORMAT_SHORT);
        return isoDate(epoch) + "T" + two(info.hour as Number) + ":" + two(info.min as Number) + ":00Z";
    }

    // ---------- Bordkarte (IATA BCBP) ----------

    // "KL 0809" / "KL809" -> "KL809"
    function normFlight(s as String) as String {
        var c = s.toUpper().toCharArray();
        var letters = "";
        var digits = "";
        for (var i = 0; i < c.size(); i++) {
            if (c[i] == ' ') { continue; }
            if (c[i] >= '0' && c[i] <= '9') {
                digits += c[i].toString();
            } else if (digits.length() == 0) {
                letters += c[i].toString();
            }
        }
        var n = digits.toNumber();
        return letters + (n == null ? "" : n.toString());
    }

    function sub(s as String, a as Number, b as Number) as String {
        if (b > s.length()) { b = s.length(); }
        if (a >= b) { return ""; }
        var r = s.substring(a, b);
        return (r == null) ? "" : r;
    }

    // Liste der Legs aus einem BCBP-String
    function parseBcbp(code as String) as Array<Dictionary> {
        var legs = [] as Array<Dictionary>;
        if (code.length() < 60 || !sub(code, 0, 1).equals("M")) {
            return legs;
        }
        var n = sub(code, 1, 2).toNumber();
        if (n == null) { return legs; }
        var off = 23;
        for (var i = 0; i < n; i++) {
            if (off + 37 > code.length()) { break; }
            var seat = trim(sub(code, off + 25, off + 29));
            // führende Nullen beim Sitz entfernen ("018D" -> "18D")
            while (seat.length() > 1 && sub(seat, 0, 1).equals("0")) {
                seat = sub(seat, 1, seat.length());
            }
            legs.add({
                :pnr => trim(sub(code, off, off + 7)),
                :from => sub(code, off + 7, off + 10),
                :to => sub(code, off + 10, off + 13),
                :flight => normFlight(sub(code, off + 13, off + 16) + sub(code, off + 16, off + 21)),
                :jday => sub(code, off + 21, off + 24).toNumber(),
                :seat => seat
            });
            var size = sub(code, off + 35, off + 37).toNumberWithBase(16);
            off += 37 + (size == null ? 0 : size);
        }
        return legs;
    }

    // Tag im Jahr -> UTC-Epoch 12:00 (nächstes passendes Jahr)
    function julianToEpoch(jday as Number) as Number {
        var now = Time.now().value();
        var y = Gregorian.utcInfo(Time.now(), Time.FORMAT_SHORT).year as Number;
        var t = Gregorian.moment({ :year => y, :month => 1, :day => 1, :hour => 12, :minute => 0, :second => 0 }).value()
              + (jday - 1) * 86400;
        if (t < now - 60 * 86400) {
            t = Gregorian.moment({ :year => y + 1, :month => 1, :day => 1, :hour => 12, :minute => 0, :second => 0 }).value()
              + (jday - 1) * 86400;
        }
        return t;
    }

    function applyBcbp(out as Array<Dictionary>) as Void {
        var raw = prop("Bcbp");
        if (raw.length() < 60) {
            return;
        }
        var passes = split(raw, '|');
        var extra = 10;
        for (var p = 0; p < passes.size(); p++) {
            var legs = parseBcbp(trim(passes[p]));
            for (var i = 0; i < legs.size(); i++) {
                var leg = legs[i];
                var found = false;
                for (var k = 0; k < out.size(); k++) {
                    if (normFlight(out[k][:flight] as String).equals(leg[:flight] as String)) {
                        if ((leg[:seat] as String).length() > 0) { out[k][:seat] = leg[:seat]; }
                        out[k][:pnr] = leg[:pnr];
                        found = true;
                    }
                }
                if (!found && leg[:jday] != null) {
                    var dep = julianToEpoch(leg[:jday] as Number);
                    var info = Gregorian.utcInfo(new Time.Moment(dep), Time.FORMAT_SHORT);
                    out.add({
                        :slot => extra,
                        :flight => leg[:flight],
                        :route => (leg[:from] as String) + "-" + (leg[:to] as String),
                        :depText => two(info.day as Number) + "." + two(info.month as Number) + "." + (info.year as Number),
                        :tz => 0,
                        :dep => dep,
                        :gate => "",
                        :seat => leg[:seat],
                        :pnr => leg[:pnr],
                        :noTime => true
                    });
                    extra++;
                }
            }
        }
    }

    // Gespeicherter Live-Status eines Flugs. Nur gültig, wenn Datum und Flugnummer
    // passen, denn nach einem neuen Import kann der Slot einem anderen Flug gehören.
    function liveFor(seg as Dictionary) as Dictionary? {
        var d = Application.Storage.getValue("live" + seg[:slot]);
        if (!(d instanceof Dictionary) || seg[:dep] == null) {
            return null;
        }
        var want = isoDate((seg[:dep] as Number) + (seg[:tz] as Number));
        if (d["date"] == null || !d["date"].toString().equals(want)) {
            return null;
        }
        if (d["fl"] == null || !d["fl"].toString().equals(normFlight(seg[:flight] as String))) {
            return null;
        }
        return d;
    }

    // Gemeldete Verspätung in Minuten, 0 wenn keine bekannt
    function delayMinutes(live as Dictionary?) as Number {
        if (live == null || live["delay"] == null) {
            return 0;
        }
        var n = live["delay"].toString().toNumber();
        return (n == null || n < 0 || n > 1440) ? 0 : n;
    }

    function isCancelled(seg as Dictionary) as Boolean {
        var live = liveFor(seg);
        return live != null && ((live["state"] != null && live["state"].toString().equals("CNX"))
            || (live["status"] != null && live["status"].toString().equals("cancelled")));
    }

    // Verspätung beim Abflug. Bei Ankunftsdaten ("A") ist nur die Landung bekannt.
    function depDelay(seg as Dictionary) as Number {
        var live = liveFor(seg);
        if (live != null && live["dir"] != null && live["dir"].toString().equals("A")) {
            return 0;
        }
        return delayMinutes(live);
    }

    // Abflug inkl. Verspätung (UTC-Epoch)
    function effDep(seg as Dictionary) as Number? {
        if (seg[:dep] == null) {
            return null;
        }
        return (seg[:dep] as Number) + depDelay(seg) * 60;
    }

    // Ankunft inkl. Verspätung (UTC-Epoch), null ohne Flugdauer
    function effArr(seg as Dictionary) as Number? {
        if (seg[:dep] == null || seg[:dur] == null) {
            return null;
        }
        return (seg[:dep] as Number) + ((seg[:dur] as Number) + delayMinutes(liveFor(seg))) * 60;
    }
}
