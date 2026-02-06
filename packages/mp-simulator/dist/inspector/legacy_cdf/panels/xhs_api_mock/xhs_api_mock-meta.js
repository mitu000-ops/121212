import * as Root from '../../core/root/root.js';
import * as UI from '../../ui/legacy/legacy.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    /**
    *@description Show Xhs Mock Panel
    */
    showXhsMockPanel: 'Show Xhs Mock Panel',
    /**
     *@description apiMock
     */
    apiMock: 'ApiMock',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_api_mock/xhs_api_mock-meta.ts', UIStrings);
const i18nLazyString = i18n.i18n.getLazilyComputedLocalizedString.bind(undefined, str_);
let loadedPanelModuleModule;
async function loadPanelModule() {
    if (!loadedPanelModuleModule) {
        // Side-effect import resources in module.json
        await Root.Runtime.Runtime.instance().loadModulePromise('panels/xhs_api_mock');
        loadedPanelModuleModule = await import('./xhs_api_mock.js');
    }
    return loadedPanelModuleModule;
}
const { isMP } = Root.Runtime.Runtime.xhsRuntime();
if (isMP) {
    UI.ViewManager.registerViewExtension({
        location: "panel" /* PANEL */,
        id: 'xhs.apiMock',
        commandPrompt: i18nLazyString(UIStrings.showXhsMockPanel),
        title: i18nLazyString(UIStrings.apiMock),
        order: 45,
        persistence: "permanent" /* PERMANENT */,
        hasToolbar: false,
        async loadView() {
            const panelModule = await loadPanelModule();
            return panelModule.APiMockPanel.instance();
        },
    });
}
//# sourceMappingURL=xhs_api_mock-meta.js.map