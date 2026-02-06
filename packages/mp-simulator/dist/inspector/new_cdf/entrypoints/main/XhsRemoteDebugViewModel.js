// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as SDK from '../../core/sdk/sdk.js';
export class XhsRemoteDebugViewModel extends SDK.SDKModel.SDKModel {
    constructor(target) {
        super(target);
        target.registerXHSMPDispatcher(this);
    }
    // 空实现
    setAppData() { }
    pageReload() { }
    storageDirty() { }
    updateAppLog() { }
}
SDK.SDKModel.SDKModel.register(XhsRemoteDebugViewModel, { capabilities: SDK.Target.Capability.None, autostart: true });
//# sourceMappingURL=XhsRemoteDebugViewModel.js.map