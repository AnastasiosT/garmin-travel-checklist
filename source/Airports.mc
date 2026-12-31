import Toybox.Lang;
import Toybox.Math;

// Koordinaten gängiger Flughäfen (für Wetter und Langstrecken-Erkennung).
// Alle anderen liefert die Handy-Seite im Reise-Import mit.
(:background)
module Airports {

    function coords(iata as String) as Array<Float>? {
        var t = {
            "STR" => [48.69, 9.22], "AMS" => [52.31, 4.76], "KUL" => [2.74, 101.71],
            "FRA" => [50.04, 8.56], "MUC" => [48.35, 11.79], "CDG" => [49.01, 2.55],
            "LHR" => [51.47, -0.45], "ZRH" => [47.46, 8.55], "VIE" => [48.11, 16.57],
            "CPH" => [55.62, 12.65], "HAM" => [53.63, 9.99], "BER" => [52.37, 13.50],
            "DUS" => [51.29, 6.77], "BCN" => [41.30, 2.08], "MAD" => [40.49, -3.57],
            "FCO" => [41.80, 12.25], "ATH" => [37.94, 23.94], "SKG" => [40.52, 22.97],
            "IST" => [41.26, 28.74], "LIS" => [38.77, -9.13], "DUB" => [53.42, -6.27],
            "JFK" => [40.64, -73.78], "EWR" => [40.69, -74.17], "BOS" => [42.36, -71.01],
            "ATL" => [33.64, -84.43], "DTW" => [42.21, -83.35], "MSP" => [44.88, -93.22],
            "ORD" => [41.97, -87.91], "IAD" => [38.95, -77.46], "MIA" => [25.79, -80.29],
            "MCO" => [28.43, -81.31], "DFW" => [32.90, -97.04], "DEN" => [39.86, -104.67],
            "LAX" => [33.94, -118.41], "SFO" => [37.62, -122.38], "SEA" => [47.45, -122.31],
            "SLC" => [40.79, -111.98], "LAS" => [36.08, -115.15], "RDU" => [35.88, -78.79],
            "CVG" => [39.05, -84.66], "AUS" => [30.19, -97.67], "YYZ" => [43.68, -79.63], "DXB" => [25.25, 55.36],
            "SIN" => [1.36, 103.99], "BKK" => [13.69, 100.75], "HKG" => [22.31, 113.91],
            "NRT" => [35.77, 140.39], "HND" => [35.55, 139.78], "CGK" => [-6.13, 106.66]
        };
        var v = t[iata];
        return (v == null) ? RLData.tripCoords(iata) : v as Array<Float>;
    }

    // Großkreis-Distanz in km, -1 wenn unbekannt
    function distanceKm(a as String, b as String) as Number {
        var p = coords(a);
        var q = coords(b);
        if (p == null || q == null) {
            return -1;
        }
        var r = Math.PI / 180.0;
        var la1 = p[0] * r; var la2 = q[0] * r;
        var dla = la2 - la1;
        var dlo = (q[1] - p[1]) * r;
        var h = Math.sin(dla / 2) * Math.sin(dla / 2)
              + Math.cos(la1) * Math.cos(la2) * Math.sin(dlo / 2) * Math.sin(dlo / 2);
        return (2 * 6371 * Math.asin(Math.sqrt(h))).toNumber();
    }

    // "STR-AMS" -> ["STR","AMS"]
    function ends(route as String) as Array<String> {
        var r = route.toUpper();
        var from = r.length() >= 3 ? r.substring(0, 3) : null;
        var to = r.length() >= 3 ? r.substring(r.length() - 3, r.length()) : null;
        return [from == null ? "" : from, to == null ? "" : to];
    }

    // Langstrecke ab 3500 km
    function isLongHaul(route as String) as Boolean {
        var e = ends(route);
        return distanceKm(e[0], e[1]) > 3500;
    }
}
