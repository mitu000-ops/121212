/* eslint-disable rulesdir/no_underscored_properties */
// eslint-disable-next-line rulesdir/es_modules_import
// import type {EventTargetEvent} from '../../core/common/EventTarget.js';
import * as SDK from '../../core/sdk/sdk.js';
// import type * as Protocol from '../../generated/protocol.js';
export class XhsAppLogModel extends SDK.SDKModel.SDKModel {
    _enabled;
    _agent;
    constructor(target) {
        super(target);
        this._enabled = false;
        this._agent = target.xhsmpAgent();
        target.registerXHSMPDispatcher(this);
    }
    // async getAppData(): Promise<EventTargetEvent<unknown>> {
    // }
    // async updateAppData(data: Protocol.XHSMP.UpdateAppDataRequest): Promise<void> {
    // }
    setAppData() {
    }
    pageReload() {
    }
    storageDirty() {
    }
    updateAppLog(data) {
        console.log('updateAppLog =============', data);
        this.dispatchEventToListeners("UpdateLog" /* UpdateLog */, data);
    }
}
SDK.SDKModel.SDKModel.register(XhsAppLogModel, { capabilities: SDK.Target.Capability.None, autostart: true });
//# sourceMappingURL=AppLogModel.js.map