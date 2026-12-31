import Toybox.Application;
import Toybox.Communications;
import Toybox.Lang;
import Toybox.PersistedContent;
import Toybox.Time;

// Holt den Live-Status eines Flugs.
// Strecke mit AMS -> Schiphol Public Flight API (OAuth2), sonst aviationstack.
class LiveFetcher {
    private var _cb as Method;
    private var _seg as Dictionary = {};
    private var _iata as String = "";
    private var _dir as String = "D";
    private var _wanted as String = "";
    private var _dates as Array<String> = [] as Array<String>;
    private var _retried as Boolean = false;

    // cb: method(live as Dictionary?, err as String?)
    function initialize(cb as Method) {
        _cb = cb;
    }

    // Ergebnis speichern, Erinnerungen an die neue Zeit anpassen, View informieren
    private function done(live as Dictionary?, err as String?) as Void {
        if (live != null) {
            Log.i("Status ok: " + live["state"] + " " + live["status"] + " Gate " + live["gate"] + " +" + live["delay"]);
            live.put("fl", RLData.normFlight(_seg[:flight] as String));
            Application.Storage.setValue("live" + _seg[:slot], live as Dictionary<String, String or Number>);
            Alerts.schedule();
        } else {
            Log.i("Status-Fehler: " + err);
        }
        _cb.invoke(live, err);
    }

    // Startet die Abfrage. Gibt eine Fehlermeldung zurück oder null, wenn gestartet.
    function start(seg as Dictionary) as String? {
        _seg = seg;
        _retried = false;

        var parts = RLData.split(seg[:flight] as String, ' ');
        var iata = "";
        for (var i = 0; i < parts.size(); i++) {
            iata += parts[i];
        }
        _iata = iata.toUpper();
        if (_iata.length() == 0) {
            return "Flugnummer fehlt";
        }

        var dep = seg[:dep];
        if (dep == null) {
            return "Abflugzeit fehlt";
        }
        var depLocal = (dep as Number) + (seg[:tz] as Number);
        _wanted = RLData.isoDate(depLocal);
        Log.i("Status " + _iata + " " + _wanted);

        var route = (seg[:route] as String).toUpper();
        var first3 = route.length() >= 3 ? route.substring(0, 3) : null;
        var fromAms = (first3 != null && first3.equals("AMS"));
        var viaAms = (route.find("AMS") != null);
        var sid = RLData.trim(RLData.prop("SchipholId"));
        var afklKey = RLData.trim(RLData.prop("AfklKey"));
        var carrier = _iata.length() >= 2 ? _iata.substring(0, 2) : "";
        var isAfkl = (carrier != null && (carrier.equals("KL") || carrier.equals("AF")));

        // 1) Abflug AMS -> Schiphol (Boarding-Status, Gatewechsel)
        if (fromAms && sid.length() > 0) {
            Log.i("-> Schiphol D");
            schipholPrepare("D", depLocal);
            return null;
        }
        // 2) KLM / Air France -> AF-KLM Open Data
        if (isAfkl && afklKey.length() > 0) {
            Log.i("-> AF-KLM");
            afklStart(afklKey, dep as Number);
            return null;
        }
        // 3) Ankunft AMS -> Schiphol
        if (viaAms && sid.length() > 0) {
            Log.i("-> Schiphol A");
            schipholPrepare("A", depLocal);
            return null;
        }

        // 4) Alles andere: AirLabs, bei Problemen aviationstack
        var alKey = RLData.trim(RLData.prop("AirlabsKey"));
        if (alKey.length() > 0) {
            Log.i("-> AirLabs");
            Communications.makeWebRequest(
                "https://airlabs.co/api/v9/flight",
                { "flight_iata" => _iata, "api_key" => alKey },
                {
                    :method => Communications.HTTP_REQUEST_METHOD_GET,
                    :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
                },
                method(:onAirlabs)
            );
            return null;
        }
        return aviationStart();
    }

    private function aviationStart() as String? {
        Log.i("-> aviationstack");
        var key = RLData.trim(RLData.prop("ApiKey"));
        if (key.length() == 0) {
            return "API-Key fehlt";
        }
        Communications.makeWebRequest(
            "https://api.aviationstack.com/v1/flights",
            { "access_key" => key, "flight_iata" => _iata, "limit" => 5 },
            {
                :method => Communications.HTTP_REQUEST_METHOD_GET,
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onAviation)
        );
        return null;
    }

    private function schipholPrepare(dir as String, depLocal as Number) as Void {
        _dir = dir;
        _dates = [_wanted] as Array<String>;
        if (dir.equals("A")) {
            // Ankunft kann am Folgetag sein (Langstrecke)
            _dates.add(RLData.isoDate(depLocal + 86400));
        }
        schipholStart();
    }

    // ---------- AF-KLM ----------

    private function afklStart(key as String, depUtc as Number) as Void {
        var carrier = _iata.substring(0, 2);
        var num = _iata.substring(2, _iata.length());
        var numS = (num == null) ? "" : num;
        while (numS.length() < 4) {
            numS = "0" + numS;
        }
        Communications.makeWebRequest(
            "https://api.airfranceklm.com/opendata/flightstatus",
            {
                "startRange" => RLData.isoUtc(depUtc - 6 * 3600),
                "endRange" => RLData.isoUtc(depUtc + 6 * 3600),
                "carrierCode" => carrier,
                "flightNumber" => numS
            },
            {
                :method => Communications.HTTP_REQUEST_METHOD_GET,
                :headers => {
                    "API-Key" => key,
                    "Accept" => "application/hal+json",
                    "Accept-Language" => "de-DE"
                },
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onAfkl)
        );
    }

    function onAfkl(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        Log.i("AF-KLM " + code);
        if (code != 200 || !(data instanceof Dictionary)) {
            done(null, code == 403 || code == 401 ? "AF-KLM: Key ungültig" : "AF-KLM " + errorText(code, null));
            return;
        }
        var flights = data["operationalFlights"];
        if (!(flights instanceof Array) || flights.size() == 0) {
            done(null, "AF-KLM: nicht gefunden");
            return;
        }
        var f = flights[0];
        if (!(f instanceof Dictionary)) {
            done(null, "AF-KLM: Antwort unlesbar");
            return;
        }
        var legs = f["flightLegs"];
        if (!(legs instanceof Array) || legs.size() == 0) {
            done(null, "AF-KLM: keine Daten");
            return;
        }
        // passendes Leg zur Abflugstadt der Strecke
        var route = (_seg[:route] as String).toUpper();
        var org = route.length() >= 3 ? route.substring(0, 3) : "";
        var leg = legs[0];
        for (var i = 0; i < legs.size(); i++) {
            var l = legs[i];
            if (l instanceof Dictionary) {
                var dc = dig(l, ["departureInformation", "airport", "code"]);
                if (org != null && dc.equals(org)) {
                    leg = l;
                    break;
                }
            }
        }
        if (!(leg instanceof Dictionary)) {
            done(null, "AF-KLM: keine Daten");
            return;
        }

        var status = str(f["flightStatusPublicLangTransl"]);
        if (status.length() == 0) { status = str(leg["legStatusPublicLangTransl"]); }
        if (status.length() == 0) { status = str(f["flightStatusPublic"]); }

        var gate = firstOf(digAny(leg, ["departureInformation", "airport", "places", "gateNumber"]));
        var term = dig(leg, ["departureInformation", "airport", "places", "departureTerminal"]);
        if (term.length() == 0) { term = dig(leg, ["departureInformation", "airport", "places", "terminalCode"]); }
        var sched = timeOf(dig(leg, ["departureInformation", "times", "scheduled"]));
        var est = timeOf(dig(leg, ["departureInformation", "times", "estimatedPublic"]));
        if (est.length() == 0) { est = timeOf(dig(leg, ["departureInformation", "times", "latestPublished"])); }
        var belt = firstOf(digAny(leg, ["arrivalInformation", "airport", "places", "baggageBelt"]));
        var cancelled = dig(leg, ["irregularity", "cancelled"]);

        done({
            "t" => Time.now().value(),
            "date" => _wanted,
            "src" => "AFKL",
            "dir" => "D",
            "state" => (cancelled.equals("Y") || cancelled.equals("true")) ? "CNX" : "",
            "status" => status,
            "gate" => gate,
            "term" => term,
            "delay" => delayMin(sched, est),
            "est" => est,
            "belt" => belt
        }, null);
    }

    // verschachtelten Wert holen ("" wenn nicht vorhanden)
    private function digAny(d as Dictionary, path as Array<String>) {
        var cur = d;
        for (var i = 0; i < path.size(); i++) {
            if (!(cur instanceof Dictionary)) {
                return null;
            }
            cur = cur[path[i]];
        }
        return cur;
    }

    private function dig(d as Dictionary, path as Array<String>) as String {
        return str(digAny(d, path));
    }

    private function firstOf(v) as String {
        if (v instanceof Array) {
            return (v.size() > 0) ? str(v[0]) : "";
        }
        return str(v);
    }

    // ---------- Schiphol ----------

    private function schipholStart() as Void {
        var tok = Application.Storage.getValue("sphTok");
        var exp = Application.Storage.getValue("sphExp");
        if (tok instanceof String && exp instanceof Number && (exp as Number) > Time.now().value() + 60) {
            schipholFlights();
        } else {
            schipholToken();
        }
    }

    private function schipholToken() as Void {
        Communications.makeWebRequest(
            "https://api.auth.schiphol.nl/oauth/token",
            {
                "grant_type" => "client_credentials",
                "client_id" => RLData.trim(RLData.prop("SchipholId")),
                "client_secret" => RLData.trim(RLData.prop("SchipholSecret")),
                "audience" => "https://api.schiphol.nl/public"
            },
            {
                :method => Communications.HTTP_REQUEST_METHOD_POST,
                :headers => { "Content-Type" => Communications.REQUEST_CONTENT_TYPE_URL_ENCODED },
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onToken)
        );
    }

    function onToken(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        Log.i("Schiphol Token " + code);
        if (code == 200 && data instanceof Dictionary && data["access_token"] != null) {
            var ttl = data["expires_in"];
            var ttlN = (ttl instanceof Number) ? ttl as Number : 1800;
            Application.Storage.setValue("sphTok", data["access_token"].toString());
            Application.Storage.setValue("sphExp", Time.now().value() + ttlN);
            schipholFlights();
        } else {
            done(null, (code == -104 || code == -2) ? "Kein Handy verbunden" : "Schiphol-Login " + code);
        }
    }

    private function schipholFlights() as Void {
        if (_dates.size() == 0) {
            done(null, "Schiphol: nicht gefunden");
            return;
        }
        var date = _dates[0];
        _dates = _dates.slice(1, null);
        var tok = Application.Storage.getValue("sphTok");
        Communications.makeWebRequest(
            "https://api.schiphol.nl/public/public-flights/v4/flights",
            { "flightName" => _iata, "scheduleDate" => date, "flightDirection" => _dir },
            {
                :method => Communications.HTTP_REQUEST_METHOD_GET,
                :headers => {
                    "Authorization" => "Bearer " + (tok == null ? "" : tok.toString()),
                    "Accept" => "application/json",
                    "ResourceVersion" => "v4"
                },
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onFlights)
        );
    }

    function onFlights(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        Log.i("Schiphol Flights " + code);
        if (code == 401 && !_retried) {
            // Token abgelaufen: einmal neu holen
            _retried = true;
            Application.Storage.deleteValue("sphTok");
            _dates = [_wanted] as Array<String>;
            schipholToken();
            return;
        }
        if (code == 204) {
            schipholFlights();
            return;
        }
        if (code != 200 || !(data instanceof Dictionary)) {
            done(null, code == 403 ? "Schiphol: nicht freigegeben" : errorText(code, null));
            return;
        }
        var list = data["flights"];
        var hit = null;
        if (list instanceof Array) {
            for (var i = 0; i < list.size(); i++) {
                var f = list[i];
                if (f instanceof Dictionary && f["flightDirection"] != null && f["flightDirection"].toString().equals(_dir)) {
                    hit = f;
                    break;
                }
            }
        }
        if (!(hit instanceof Dictionary)) {
            schipholFlights();
            return;
        }

        var state = "";
        var pfs = hit["publicFlightState"];
        if (pfs instanceof Dictionary && pfs["flightStates"] instanceof Array) {
            var st = pfs["flightStates"] as Array;
            if (st.size() > 0) {
                state = str(st[0]);
            }
        }
        var est = "";
        if (_dir.equals("D")) {
            est = timeOf(hit["publicEstimatedOffBlockTime"]);
        } else {
            est = timeOf(hit["actualLandingTime"]);
            if (est.length() == 0) {
                est = timeOf(hit["estimatedLandingTime"]);
            }
        }
        var belt = "";
        var bc = hit["baggageClaim"];
        if (bc instanceof Dictionary && bc["belts"] instanceof Array) {
            var belts = bc["belts"] as Array;
            if (belts.size() > 0) {
                belt = str(belts[0]);
            }
        }
        var sched = timeOf(hit["scheduleTime"]);
        if (sched.length() == 0) {
            sched = timeOf(hit["scheduleDateTime"]);
        }

        done({
            "t" => Time.now().value(),
            "date" => _wanted,
            "src" => "SPH",
            "dir" => _dir,
            "state" => state,
            "status" => "",
            "gate" => str(hit["gate"]),
            "term" => str(hit["terminal"]),
            "delay" => delayMin(sched, est),
            "est" => est,
            "belt" => belt
        }, null);
    }

    // ---------- AirLabs ----------

    function onAirlabs(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        Log.i("AirLabs " + code);
        var r = null;
        if (code == 200 && data instanceof Dictionary) {
            r = data["response"];
        }
        // Fehler, Limit oder nicht im Free-Plan -> aviationstack versuchen
        if (!(r instanceof Dictionary)) {
            fallback("AirLabs " + code);
            return;
        }
        var depTime = str(r["dep_time"]);
        var d10 = (depTime.length() >= 10) ? depTime.substring(0, 10) : null;
        if (d10 == null || !d10.equals(_wanted)) {
            // AirLabs liefert nur den aktuellen/nächsten Umlauf
            fallback("AirLabs: anderes Datum");
            return;
        }
        var status = str(r["status"]);
        var st = "";
        if (status.equals("scheduled")) { st = "SCH"; }
        else if (status.equals("en-route")) { st = "AIR"; }
        else if (status.equals("landed")) { st = "LND"; }
        else if (status.equals("cancelled")) { st = "CNX"; }
        done({
            "t" => Time.now().value(),
            "date" => _wanted,
            "src" => "AL",
            "dir" => "D",
            "state" => st,
            "status" => status,
            "gate" => str(r["dep_gate"]),
            "term" => str(r["dep_terminal"]),
            "delay" => str(r["dep_delayed"]),
            "est" => timeOf(str(r["dep_estimated"]).length() > 0 ? r["dep_estimated"] : null),
            "belt" => str(r["arr_baggage"])
        }, null);
    }

    private function fallback(reason as String) as Void {
        var err = aviationStart();
        if (err != null) {
            done(null, reason);
        }
    }

    // ---------- aviationstack ----------

    function onAviation(code as Number, data as Dictionary or String or PersistedContent.Iterator or Null) as Void {
        Log.i("aviationstack " + code);
        if (code != 200 || !(data instanceof Dictionary)) {
            done(null, errorText(code, data));
            return;
        }
        var list = data["data"];
        if (!(list instanceof Array) || list.size() == 0) {
            done(null, "Flug nicht gefunden");
            return;
        }
        var hit = null;
        for (var i = 0; i < list.size(); i++) {
            var e = list[i];
            if (e instanceof Dictionary && e["flight_date"] != null && e["flight_date"].toString().equals(_wanted)) {
                hit = e;
                break;
            }
        }
        if (!(hit instanceof Dictionary)) {
            done(null, "Noch keine Daten für " + _wanted);
            return;
        }
        var dep = hit["departure"];
        var arr = hit["arrival"];
        done({
            "t" => Time.now().value(),
            "date" => _wanted,
            "src" => "AVS",
            "dir" => "D",
            "state" => "",
            "status" => str(hit["flight_status"]),
            "gate" => (dep instanceof Dictionary) ? str(dep["gate"]) : "",
            "term" => (dep instanceof Dictionary) ? str(dep["terminal"]) : "",
            "delay" => (dep instanceof Dictionary && dep["delay"] != null) ? dep["delay"].toString() : "",
            "est" => (dep instanceof Dictionary) ? timeOf(dep["estimated"]) : "",
            "belt" => (arr instanceof Dictionary) ? str(arr["baggage"]) : ""
        }, null);
    }

    // ---------- Hilfen ----------

    private function str(v) as String {
        return (v == null) ? "" : v.toString();
    }

    // "2026-11-14T06:25:00.000+01:00" -> "06:25", "06:25:00" -> "06:25"
    private function timeOf(v) as String {
        if (v == null) {
            return "";
        }
        var s = v.toString();
        var r = null;
        if (s.length() >= 16 && (s.find("T") != null || s.find(" ") == 10)) {
            r = s.substring(11, 16);
        } else if (s.length() >= 5) {
            r = s.substring(0, 5);
        }
        return (r == null) ? "" : r;
    }

    // Minuten zwischen "HH:MM"-Zeiten (Plan vs. erwartet), leer wenn unbekannt
    private function delayMin(sched as String, est as String) as String {
        if (sched.length() < 5 || est.length() < 5) {
            return "";
        }
        var a = RLData.split(sched, ':');
        var b = RLData.split(est, ':');
        var ah = a[0].toNumber(); var am = a[1].toNumber();
        var bh = b[0].toNumber(); var bm = b[1].toNumber();
        if (ah == null || am == null || bh == null || bm == null) {
            return "";
        }
        var d = (bh * 60 + bm) - (ah * 60 + am);
        if (d < -720) { d += 1440; }
        if (d <= 0 || d > 720) {
            return "";
        }
        return d.toString();
    }

    private function errorText(code as Number, data) as String {
        if (data instanceof Dictionary && data["error"] instanceof Dictionary) {
            var c = data["error"]["code"];
            if (c != null) {
                var cs = c.toString();
                if (cs.find("limit") != null) { return "API-Limit erreicht"; }
                if (cs.find("access_key") != null) { return "API-Key ungültig"; }
                return "API: " + cs;
            }
        }
        if (code == -104 || code == -2) { return "Kein Handy verbunden"; }
        if (code == -300) { return "Zeitüberschreitung"; }
        if (code == -402 || code == -403) { return "Antwort zu groß"; }
        if (code == 401) { return "Key ungültig"; }
        if (code == 429) { return "API-Limit erreicht"; }
        return "Fehler " + code;
    }
}
