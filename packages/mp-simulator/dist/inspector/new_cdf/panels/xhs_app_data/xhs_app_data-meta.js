// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as Root from '../../core/root/root.js';
import * as UI from '../../ui/legacy/legacy.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    /**
     *@description Show Xhs App Data Panel
     */
    showXhsAppData: 'Show Xhs App Data Panel',
    /**
     *@description AppData
     */
    appData: 'AppData',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_app_data/xhs_app_data-meta.ts', UIStrings);
const i18nLazyString = i18n.i18n.getLazilyComputedLocalizedString.bind(undefined, str_);
let loadedXhsAppDataModuleModule;
async function loadXhsAppDataPanelModule() {
    if (!loadedXhsAppDataModuleModule) {
        // Side-effect import resources in module.json
        loadedXhsAppDataModuleModule = await import('./xhs_app_data.js');
    }
    return loadedXhsAppDataModuleModule;
}
// xhs-mp
const { isMP } = Root.Runtime.Runtime.xhsRuntime();
if (isMP) {
    UI.ViewManager.registerViewExtension({
        location: "panel" /* UI.ViewManager.ViewLocationValues.PANEL */,
        id: 'xhs.appData',
        commandPrompt: i18nLazyString(UIStrings.showXhsAppData),
        title: i18nLazyString(UIStrings.appData),
        order: 44,
        persistence: "permanent" /* UI.ViewManager.ViewPersistence.PERMANENT */,
        hasToolbar: false,
        async loadView() {
            const XhsAppDataModule = await loadXhsAppDataPanelModule();
            return XhsAppDataModule.AppDataPanel.instance();
        },
    });
}
//# sourceMappingURL=xhs_app_data-meta.js.map