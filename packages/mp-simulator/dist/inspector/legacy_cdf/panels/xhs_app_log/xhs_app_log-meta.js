// Copyright 2020 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as Root from '../../core/root/root.js';
import * as UI from '../../ui/legacy/legacy.js';
import * as i18n from '../../core/i18n/i18n.js';
const UIStrings = {
    /**
    *@description Command for showing the 'AppLog' tool
    */
    showAppLog: 'Show AppLog',
    /**
    *@description Title of the Network tool
    */
    AppLog: 'AppLog',
    /**
    *@description Title of an action that hides network request details
    */
    hideRequestDetails: 'Hide request details',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_app_log/xhs_app_log-meta.ts', UIStrings);
const i18nLazyString = i18n.i18n.getLazilyComputedLocalizedString.bind(undefined, str_);
let loadedNetworkModule;
async function loadNetworkModule() {
    if (!loadedNetworkModule) {
        // Side-effect import resources in module.json
        await Root.Runtime.Runtime.instance().loadModulePromise('panels/xhs_app_log');
        loadedNetworkModule = await import('./xhs_app_log.js');
    }
    return loadedNetworkModule;
}
function maybeRetrieveContextTypes(getClassCallBack) {
    if (loadedNetworkModule === undefined) {
        return [];
    }
    return getClassCallBack(loadedNetworkModule);
}
UI.ViewManager.registerViewExtension({
    location: "panel" /* PANEL */,
    id: 'AppLog',
    commandPrompt: i18nLazyString(UIStrings.showAppLog),
    title: i18nLazyString(UIStrings.AppLog),
    order: 40,
    async loadView() {
        const XhsAppLog = await loadNetworkModule();
        return XhsAppLog.NetworkPanel.NetworkPanel.instance();
    },
});
UI.ActionRegistration.registerActionExtension({
    actionId: 'AppLog.hide-request-details',
    category: UI.ActionRegistration.ActionCategory.NETWORK,
    title: i18nLazyString(UIStrings.hideRequestDetails),
    contextTypes() {
        return maybeRetrieveContextTypes(XhsAppLog => [XhsAppLog.NetworkPanel.NetworkPanel]);
    },
    async loadActionDelegate() {
        const XhsAppLog = await loadNetworkModule();
        return XhsAppLog.NetworkPanel.ActionDelegate.instance();
    },
    bindings: [
        {
            shortcut: 'Esc',
        },
    ],
});
//# sourceMappingURL=xhs_app_log-meta.js.map