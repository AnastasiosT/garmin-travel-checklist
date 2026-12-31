import Toybox.Attention;
import Toybox.Lang;
import Toybox.WatchUi;

module ChecklistMenu {

    function open(listIdx as Number, parentItem as WatchUi.MenuItem) as Void {
        var menu = new WatchUi.CheckboxMenu({:title => RLData.listName(listIdx)});
        var items = RLData.listItems(listIdx);
        var map = RLData.checkedMap(listIdx);
        for (var i = 0; i < items.size(); i++) {
            menu.addItem(new WatchUi.CheckboxMenuItem(items[i], null, items[i], map.hasKey(items[i]), null));
        }
        // CheckboxMenu nimmt nur CheckboxMenuItems, daher auch der Reset-Eintrag als Checkbox
        menu.addItem(new WatchUi.CheckboxMenuItem("Zurücksetzen", "Alle Haken entfernen", :reset, false, null));
        WatchUi.pushView(menu, new ChecklistDelegate(listIdx, menu, parentItem, items.size()), WatchUi.SLIDE_LEFT);
    }
}

class ChecklistDelegate extends WatchUi.Menu2InputDelegate {
    private var _idx as Number;
    private var _menu as WatchUi.CheckboxMenu;
    private var _parent as WatchUi.MenuItem;
    private var _count as Number;

    function initialize(idx as Number, menu as WatchUi.CheckboxMenu, parent as WatchUi.MenuItem, count as Number) {
        Menu2InputDelegate.initialize();
        _idx = idx;
        _menu = menu;
        _parent = parent;
        _count = count;
    }

    function onSelect(item as WatchUi.MenuItem) as Void {
        if (item.getId() == :reset) {
            if (item instanceof WatchUi.CheckboxMenuItem) {
                item.setChecked(false);
            }
            WatchUi.pushView(new WatchUi.Confirmation("Liste zurücksetzen?"),
                             new ResetConfirmDelegate(self), WatchUi.SLIDE_IMMEDIATE);
            return;
        }
        if (item instanceof WatchUi.CheckboxMenuItem) {
            RLData.setChecked(_idx, item.getId() as String, item.isChecked());
            refreshParent();
            var p = RLData.progress(_idx);
            if (p[1] > 0 && p[0] == p[1] && (Attention has :vibrate)) {
                Attention.vibrate([new Attention.VibeProfile(80, 200),
                                   new Attention.VibeProfile(0, 100),
                                   new Attention.VibeProfile(80, 200)]);
            }
        }
    }

    function doReset() as Void {
        RLData.resetList(_idx);
        for (var i = 0; i < _count; i++) {
            var it = _menu.getItem(i);
            if (it instanceof WatchUi.CheckboxMenuItem) {
                it.setChecked(false);
            }
        }
        refreshParent();
        WatchUi.requestUpdate();
    }

    private function refreshParent() as Void {
        _parent.setSubLabel(MainMenu.progressLabel(_idx));
    }
}

class ResetConfirmDelegate extends WatchUi.ConfirmationDelegate {
    private var _target as ChecklistDelegate;

    function initialize(target as ChecklistDelegate) {
        ConfirmationDelegate.initialize();
        _target = target;
    }

    function onResponse(response as WatchUi.Confirm) as Boolean {
        if (response == WatchUi.CONFIRM_YES) {
            _target.doReset();
        }
        return true;
    }
}
