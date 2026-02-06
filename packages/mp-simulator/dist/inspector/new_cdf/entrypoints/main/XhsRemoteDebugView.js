// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as UI from '../../ui/legacy/legacy.js';
import * as SDK from '../../core/sdk/sdk.js';
import { XhsRemoteDebugViewModel, } from './XhsRemoteDebugViewModel.js';
let xhsConnectionView;
export class XhsRemoteDebugView extends UI.Widget.VBox {
    deviceListElement;
    networkListElement;
    endButton;
    static instance() {
        if (!xhsConnectionView) {
            xhsConnectionView = new XhsRemoteDebugView();
        }
        return xhsConnectionView;
    }
    constructor() {
        super(true);
        // Runtime.Runtime.cachedResources.set('ui/xhs-connection-view.css', '\n.root { width: 200px; overflow: hidden; }\n.root.hidden { display: none; }\n.arrow-icon { position: absolute; top: 6px; right: 0; cursor: pointer; }\n.arrow-icon.collapsed { transform: rotate(180deg); }\n.title { padding: 0 12px; line-height: 34px; font-weight: bold; border-bottom: 1px solid #ddd; margin-bottom: 4px; }\n.end-button { font-size: 14px; text-align: center; line-height: 40px; border-top: 1px solid #ddd; background: #fff; position: absolute; bottom: 0; left: 0; right: 0; cursor: pointer; }\n.end-button[disabled] {\n    cursor: not-allowed;\n    color: rgba(0,0,0,.25);\n    background: #f5f5f5;\n}\n.list-item { display: flex; padding: 4px 12px; align-items: center; }\n.list-label { width: 70px; flex: none; color: #959595; overflow: hidden; text-overflow: ellipsis; }\n.list-value { flex: 1; overflow: hidden; text-overflow: ellipsis; }\n.indicator-icon { width: 8px; height: 8px; border-radius: 50%; background: #00c777; float: right; margin: 4px 4px 0 0; }\n.indicator-icon.ready { background: #faad14; }\n.indicator-icon.danger { background: #f5222d; }\n');
        // this.registerRequiredCSS('ui/xhs-connection-view.css');
        this.contentElement.classList.add('root');
        this.deviceListElement = null;
        this.networkListElement = null;
        this.endButton = document.createElement('div');
        this.endButton.classList.add('end-button');
        this.endButton.textContent = '停止调试';
        this.endButton.addEventListener('click', this.disconnect.bind(this));
        this.contentElement.appendChild(this.endButton);
        SDK.TargetManager.TargetManager.instance().observeModels(XhsRemoteDebugViewModel, this);
    }
    disconnect() { }
    modelAdded(model) {
        model.addEventListener("SetAppData" /* ModelEvents.SetAppData */, this.setAppData, this);
    }
    modelRemoved(model) {
        model.removeEventListener("SetAppData" /* ModelEvents.SetAppData */, this.setAppData, this);
    }
    setAppData() { }
    async presentUI() {
        const rootWidget = UI.InspectorView.InspectorView.instance().parentWidget();
        rootWidget.element.setAttribute('style', 'flex-direction: row !important;' +
            rootWidget.element.getAttribute('style'));
        this.show(rootWidget.element);
        this.element.setAttribute('style', 'flex: none; min-width: 26px; background: #fafafa; border-left: 1px solid #ddd;');
        this.createDeviceList();
        this.createNetworkList();
    }
    createListItem(label, value) {
        const listContainer = document.createElement('div');
        listContainer.classList.add('list-item');
        const labelElement = document.createElement('div');
        labelElement.classList.add('list-label');
        labelElement.textContent = label;
        listContainer.appendChild(labelElement);
        if (typeof value === 'string') {
            const valueElement = document.createElement('div');
            valueElement.classList.add('list-value');
            valueElement.title = value;
            valueElement.textContent = value;
            listContainer.appendChild(valueElement);
        }
        else {
            listContainer.appendChild(value);
        }
        return listContainer;
    }
    createDeviceList() {
        const container = document.createElement('div');
        const titleElement = document.createElement('div');
        titleElement.classList.add('title');
        titleElement.textContent = '设备信息';
        container.appendChild(titleElement);
        const items = [
            { label: '设备型号', value: 'iPhone 6s' },
            { label: '系统版本', value: '14.8' },
            { label: '客户端版本', value: '7.18' },
            { label: '基础库版本', value: '3.x' },
        ];
        items.forEach(({ label, value }) => {
            container.appendChild(this.createListItem(label, value));
        });
        if (this.deviceListElement) {
            this.deviceListElement.replaceWith(container);
        }
        else {
            this.contentElement.appendChild(container);
        }
        this.deviceListElement = container;
    }
    createNetworkList() {
        const container = document.createElement('div');
        const titleElement = document.createElement('div');
        titleElement.classList.add('title');
        titleElement.textContent = '连接信息';
        container.appendChild(titleElement);
        const items = [{ label: '连接状态', value: this.createStatusIndicator(2) }];
        items.forEach(({ label, value }) => {
            container.appendChild(this.createListItem(label, value));
        });
        if (this.networkListElement) {
            this.networkListElement.replaceWith(container);
        }
        else {
            this.contentElement.appendChild(container);
        }
        this.networkListElement = container;
    }
    createStatusIndicator(statusCode) {
        const statusList = [
            { icon: 'ready', text: '连接中' },
            { icon: '', text: '正常' },
            { icon: 'danger', text: '已关闭' },
        ];
        const status = statusList[statusCode];
        if (!status) {
            return 'unknown';
        }
        const valueElement = document.createElement('div');
        valueElement.classList.add('list-value');
        valueElement.title = status.text;
        valueElement.appendChild(document.createTextNode(status.text));
        const icon = document.createElement('div');
        icon.classList.add('indicator-icon');
        icon.classList.add(status.icon);
        valueElement.appendChild(icon);
        return valueElement;
    }
}
//# sourceMappingURL=XhsRemoteDebugView.js.map