import Toybox.Lang;
import Toybox.Time;
import Toybox.WatchUi;

module MainMenu {

    function build() as WatchUi.Menu2 {
        var menu = new WatchUi.Menu2({:title => "Reise & Listen"});
        menu.addItem(new WatchUi.MenuItem("Reise", travelLabel(), :travel, null));
        menu.addItem(new WatchUi.MenuItem("Im Flug", "GPS: Distanz, Tempo, Ankunft", :flight, null));
        var conn = Connection.find();
        if (conn != null) {
            menu.addItem(new WatchUi.MenuItem("Umstieg " + Connection.airport(conn), Connection.label(conn), :connection, null));
        }
        var dest = Weather.nextDest();
        if (dest.length() > 0) {
            menu.addItem(new WatchUi.MenuItem("Wetter " + dest, weatherLabel(dest), :weather, null));
        }
        for (var i = 0; i < RLData.LIST_COUNT; i++) {
            if (RLData.listItems(i).size() == 0) {
                continue;
            }
            menu.addItem(new WatchUi.MenuItem(RLData.listName(i), progressLabel(i), i, null));
        }
        var past = pastSegments();
        if (past.size() > 0) {
            menu.addItem(new WatchUi.MenuItem("Vergangene Flüge", past.size() + " Flüge", :past, null));
        }
        return menu;
    }

    function progressLabel(i as Number) as String {
        var p = RLData.progress(i);
        return p[0] + "/" + p[1] + " erledigt";
    }

    function weatherLabel(dest as String) as String {
        var w = Weather.cached(dest);
        if (w == null) {
            return "Ortszeit und Wetter";
        }
        return "Ortszeit " + Weather.destTime(dest) + " | " + (w["temp"] as Number) + "°";
    }

    function travelLabel() as String {
        var segs = upcomingSegments();
        if (segs.size() == 0) {
            return "Keine anstehenden Flüge";
        }
        var idx = RLData.nextSegment(segs);
        if (idx < 0) {
            return "Gerade unterwegs";
        }
        var s = segs[idx];
        if (s[:noTime] == true) {
            return (s[:route] as String) + " am " + (s[:depText] as String);
        }
        return "Abflug in " + RLData.countdown((RLData.effDep(s) as Number) - Time.now().value());
    }

    // Flüge, die noch anstehen oder vor weniger als 3 h gestartet sind
    function upcomingSegments() as Array<Dictionary> {
        var all = RLData.segments();
        var out = [] as Array<Dictionary>;
        var limit = Time.now().value() - 3 * 3600;
        for (var i = 0; i < all.size(); i++) {
            var d = all[i][:dep];
            if (d == null || (d as Number) > limit) {
                out.add(all[i]);
            }
        }
        return out;
    }

    function pastSegments() as Array<Dictionary> {
        var all = RLData.segments();
        var out = [] as Array<Dictionary>;
        var limit = Time.now().value() - 3 * 3600;
        for (var i = all.size() - 1; i >= 0; i--) {
            var d = all[i][:dep];
            if (d != null && (d as Number) <= limit) {
                out.add(all[i]);
            }
        }
        return out;
    }

    function openPast() as Void {
        var menu = new WatchUi.Menu2({:title => "Vergangene Flüge"});
        var past = pastSegments();
        for (var i = 0; i < past.size(); i++) {
            var s = past[i];
            var sub = s[:depText] as String;
            var live = RLData.liveFor(s);
            if (live != null && live["delay"] != null && live["delay"].toString().length() > 0
                && !live["delay"].toString().equals("0")) {
                sub += " | +" + live["delay"].toString() + " min";
            }
            menu.addItem(new WatchUi.MenuItem((s[:flight] as String) + " " + (s[:route] as String), sub, i, null));
        }
        WatchUi.pushView(menu, new WatchUi.Menu2InputDelegate(), WatchUi.SLIDE_LEFT);
    }
}

class MainMenuDelegate extends WatchUi.Menu2InputDelegate {

    function initialize(menu as WatchUi.Menu2) {
        Menu2InputDelegate.initialize();
    }

    function onSelect(item as WatchUi.MenuItem) as Void {
        var id = item.getId();
        if (id == :travel) {
            var v = new TravelView();
            WatchUi.pushView(v, new TravelDelegate(v), WatchUi.SLIDE_LEFT);
        } else if (id == :flight) {
            WatchUi.pushView(new FlightView(), new WatchUi.BehaviorDelegate(), WatchUi.SLIDE_LEFT);
        } else if (id == :connection) {
            var c = new ConnectionView();
            WatchUi.pushView(c, new ConnectionDelegate(c), WatchUi.SLIDE_LEFT);
        } else if (id == :weather) {
            var w = new WeatherView(Weather.nextDest());
            WatchUi.pushView(w, new WeatherDelegate(w), WatchUi.SLIDE_LEFT);
        } else if (id == :past) {
            MainMenu.openPast();
        } else if (id instanceof Number) {
            ChecklistMenu.open(id, item);
        }
    }
}
