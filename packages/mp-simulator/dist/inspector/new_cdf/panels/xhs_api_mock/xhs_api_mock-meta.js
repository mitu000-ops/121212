// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as UI from '../../ui/legacy/legacy.js';
import * as Root from '../../core/root/root.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    /**
    *@description Show Xhs Mock Panel
    */
    showXhsMockPanel: 'Show Xhs ApiMock Panel',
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
        loadedPanelModuleModule = await import('./xhs_api_mock.js');
    }
    return loadedPanelModuleModule;
}
// xhs-mp
const { isMP } = Root.Runtime.Runtime.xhsRuntime();
if (isMP) {
    UI.ViewManager.registerViewExtension({
        location: "panel" /* UI.ViewManager.ViewLocationValues.PANEL */,
        id: 'xhs.apiMock',
        commandPrompt: i18nLazyString(UIStrings.showXhsMockPanel),
        title: i18nLazyString(UIStrings.apiMock),
        order: 45,
        persistence: "permanent" /* UI.ViewManager.ViewPersistence.PERMANENT */,
        hasToolbar: false,
        async loadView() {
            const panelModule = await loadPanelModule();
            return panelModule.APiMockPanel.instance();
        },
    });
}
//# sourceMappingURL=xhs_api_mock-meta.js.map