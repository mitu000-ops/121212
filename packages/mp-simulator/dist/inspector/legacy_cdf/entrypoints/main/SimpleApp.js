// Copyright 2014 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as UI from '../../ui/legacy/legacy.js';
import * as Root from '../../core/root/root.js';
import { XhsConnectionView } from './XhsConnectionView.js';
export class SimpleApp {
    presentUI(document) {
        const rootView = new UI.RootView.RootView();
        UI.InspectorView.InspectorView.instance().show(rootView.element);
        rootView.attachToDocument(document);
        rootView.focus();
        // @xhs-mp
        // TODO: show connection info panel
        const { isRealMachine, isSimulatorElectronAppMode } = Root.Runtime.Runtime.xhsRuntime();
        if ((isRealMachine || isSimulatorElectronAppMode) && 1 > 2) {
            XhsConnectionView.instance().presentUI();
        }
    }
}
let simpleAppProviderInstance;
export class SimpleAppProvider {
    static instance(opts = { forceNew: null }) {
        const { forceNew } = opts;
        if (!simpleAppProviderInstance || forceNew) {
            simpleAppProviderInstance = new SimpleAppProvider();
        }
        return simpleAppProviderInstance;
    }
    createApp() {
        return new SimpleApp();
    }
}
//# sourceMappingURL=SimpleApp.js.map