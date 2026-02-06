// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as SDK from '../../core/sdk/sdk.js';
export class XhsAppDataModel extends SDK.SDKModel.SDKModel {
    _enabled;
    _agent;
    constructor(target) {
        super(target);
        this._enabled = false;
        this._agent = target.xhsmpAgent();
        target.registerXHSMPDispatcher(this);
    }
    _flushContexts() {
        this.dispatchEventToListeners("ModelReset" /* Events.ModelReset */);
    }
    async getAppData() {
        const { getError, data } = await this._agent.invoke_getAppData();
        if (getError()) {
            return { data: {} };
        }
        return data;
    }
    async updateAppData(data) {
        this._agent.invoke_updateAppData(data);
    }
    setAppData(data) {
        this.dispatchEventToListeners("SetAppData" /* Events.SetAppData */, data);
    }
    pageReload() {
        this.dispatchEventToListeners("PageReload" /* Events.PageReload */);
    }
    // 空实现
    storageDirty() { }
    updateAppLog() { }
}
SDK.SDKModel.SDKModel.register(XhsAppDataModel, { capabilities: SDK.Target.Capability.None, autostart: true });
//# sourceMappingURL=AppDataModel.js.map