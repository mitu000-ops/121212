// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as UI from '../../ui/legacy/legacy.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    /**
     *@description Show Xhs Audits Panel
     */
    showXhsAudits: 'Show Xhs Audits Panel',
    /**
     *@description audits
     */
    audits: 'Audits',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_audits/xhs_audits-meta.ts', UIStrings);
const i18nLazyString = i18n.i18n.getLazilyComputedLocalizedString.bind(undefined, str_);
let loadedPanelModuleModule;
async function loadPanelModule() {
    if (!loadedPanelModuleModule) {
        loadedPanelModuleModule = await import('./xhs_audits.js');
    }
    return loadedPanelModuleModule;
}
// @ts-ignore
globalThis.extensions = {
    'audits': {
        order: 42,
        persistence: "permanent" /* UI.ViewManager.ViewPersistence.PERMANENT */,
        hasToolbar: false,
    },
};
// @ts-ignore
for (const id in globalThis.extensions) {
    // @ts-ignore
    const extension = globalThis.extensions;
    UI.ViewManager.registerViewExtension({
        location: "panel" /* UI.ViewManager.ViewLocationValues.PANEL */,
        id: `xhs.${id}`,
        commandPrompt: i18nLazyString(UIStrings.showXhsAudits),
        title: i18nLazyString(UIStrings.audits),
        order: extension.order,
        persistence: extension.persistence,
        hasToolbar: extension.hasToolbar,
        async loadView() {
            const panelModule = await loadPanelModule();
            return panelModule.AuditsPanel.instance();
        },
    });
}
//# sourceMappingURL=xhs_audits-meta.js.map