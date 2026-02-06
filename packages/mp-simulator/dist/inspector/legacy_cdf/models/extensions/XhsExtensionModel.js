// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as SDK from '../../core/sdk/sdk.js';
class XhsExtensionDispatch {
    delegate;
    constructor(delegate) {
        this.delegate = delegate;
    }
    onEvent(params) {
        this.delegate.notifyExtensions(params);
    }
}
export class XhsExtensionModel extends SDK.SDKModel.SDKModel {
    _enabled;
    _agent;
    eventListeners = [];
    constructor(target) {
        super(target);
        this._enabled = false;
        this._agent = target.xhsmpAgent();
        target.registerXHSMPExtensionMsgHandler(new XhsExtensionDispatch(this));
        // @ts-ignore
        window.xhsmpBridge = {
            callFromExtension: this.callFromExtension.bind(this),
            onEvent: this.onEvent.bind(this)
        };
    }
    notifyExtensions(msg) {
        this.eventListeners.forEach(fn => {
            fn(msg);
        });
    }
    onEvent(fn) {
        this.eventListeners.push(fn);
    }
    async callFromExtension(params) {
        return await this._agent?.invoke_callFromExtension(params);
    }
}
SDK.SDKModel.SDKModel.register(XhsExtensionModel, {
    capabilities: SDK.Target.Capability.None,
    autostart: true,
});
//# sourceMappingURL=XhsExtensionModel.js.map