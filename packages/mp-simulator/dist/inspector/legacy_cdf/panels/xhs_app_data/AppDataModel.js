/* eslint-disable rulesdir/no_underscored_properties */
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
        this.dispatchEventToListeners("ModelReset" /* ModelReset */);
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
        this.dispatchEventToListeners("SetAppData" /* SetAppData */, data);
    }
    pageReload() {
        this.dispatchEventToListeners("PageReload" /* PageReload */);
    }
    storageDirty() {
    }
    updateAppLog() { }
}
SDK.SDKModel.SDKModel.register(XhsAppDataModel, { capabilities: SDK.Target.Capability.None, autostart: true });
//# sourceMappingURL=AppDataModel.js.map