import * as Root from '../../core/root/root.js';
import * as UI from '../../ui/legacy/legacy.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    showXhsAppData: 'Show Xhs App Data Panel',
    appData: 'AppData',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_app_data/xhs_app_data-meta.ts', UIStrings);
const i18nLazyString = i18n.i18n.getLazilyComputedLocalizedString.bind(undefined, str_);
let loadedXhsAppDataModuleModule;
async function loadXhsAppDataPanelModule() {
    if (!loadedXhsAppDataModuleModule) {
        // Side-effect import resources in module.json
        await Root.Runtime.Runtime.instance().loadModulePromise('panels/xhs_app_data');
        loadedXhsAppDataModuleModule = await import('./xhs_app_data.js');
    }
    return loadedXhsAppDataModuleModule;
}
const { isMP } = Root.Runtime.Runtime.xhsRuntime();
if (isMP) {
    UI.ViewManager.registerViewExtension({
        location: "panel" /* PANEL */,
        id: 'xhs.appData',
        commandPrompt: i18nLazyString(UIStrings.showXhsAppData),
        title: i18nLazyString(UIStrings.appData),
        order: 44,
        persistence: "permanent" /* PERMANENT */,
        hasToolbar: false,
        async loadView() {
            console.log(11111, 'load appData webview')
            const XhsAppDataModule = await loadXhsAppDataPanelModule();
            console.log(2222, 'load appData webview done')
            return XhsAppDataModule.AppDataPanel.instance();
        },
    });
}
//# sourceMappingURL=xhs_app_data-meta.js.map