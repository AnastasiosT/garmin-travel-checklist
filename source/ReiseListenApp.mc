import Toybox.Application;
import Toybox.Lang;
import Toybox.WatchUi;

(:background)
class ReiseListenApp extends Application.AppBase {

    function initialize() {
        AppBase.initialize();
    }

    function getInitialView() {
        Alerts.schedule();
        var menu = MainMenu.build();
        return [menu, new MainMenuDelegate(menu)];
    }

    (:glance)
    function getGlanceView() {
        return [new ReiseGlanceView()];
    }

    function getServiceDelegate() {
        return [new BgService()];
    }

    function onBackgroundData(data) as Void {
        Alerts.schedule();
    }

    function onSettingsChanged() as Void {
        Alerts.schedule();
        WatchUi.requestUpdate();
    }
}
