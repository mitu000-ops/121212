// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as SDK from '../../core/sdk/sdk.js';
import * as UI from '../../ui/legacy/legacy.js';
import { XhsAppDataModel } from './AppDataModel.js';
import * as DataGrid from '../../ui/legacy/components/data_grid/data_grid.js';
import jsoneditorStyles from '../../third_party/jsoneditor/jsoneditor.css.legacy.js';
import appDataWidgetStyles from './appDataWidget.css.legacy.js';
import appDataPanelStyles from './appDataPanel.css.legacy.js';
let appDataPanelInstance;
let intervalId = null;
let lastData = {};
const debounce = (func, wait = 300) => {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            func.apply(this, args);
        }, wait);
    };
};
function deepEqual(obj1, obj2) {
    if (obj1 === obj2) {
        return true;
    }
    if (typeof obj1 !== 'object' || typeof obj2 !== 'object') {
        return false;
    }
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) {
        return false;
    }
    for (const key of keys1) {
        if (!deepEqual(obj1[key], obj2[key])) {
            return false;
        }
    }
    return true;
}
export class AppDataPanel extends UI.Panel.Panel {
    editorView;
    pagePathGridImpl;
    jsonEditorWidget;
    jsonEditor;
    currentPagePath;
    appData;
    constructor() {
        super('xhs_app_data');
        const initialDebugSidebarWidth = 225;
        this.editorView = new UI.SplitWidget.SplitWidget(true, false, 'xhsAppDataPanelSplitViewState', initialDebugSidebarWidth);
        this.editorView.enableShowModeSaving();
        this.editorView.show(this.element);
        this.pagePathGridImpl = this.createPagePathGrid();
        this.jsonEditorWidget = new UI.Widget.Widget(false);
        this.jsonEditorWidget.registerRequiredCSS(jsoneditorStyles);
        this.jsonEditorWidget.registerRequiredCSS(appDataWidgetStyles);
        this.jsonEditor = this.createJsonEditor();
        SDK.TargetManager.TargetManager.instance().observeModels(XhsAppDataModel, this);
        this.pagePathGridImpl.addEventListener(DataGrid.DataGrid.Events.SelectedNode, page => {
            this.currentPagePath = page.data.data.value;
            this.pollRealtimeData().catch(() => { });
        });
        this.currentPagePath = '';
        this.appData = {};
    }
    static instance(opts = { forceNew: false }) {
        if (opts.forceNew || !appDataPanelInstance) {
            appDataPanelInstance = new AppDataPanel();
        }
        return appDataPanelInstance;
    }
    createPagePathGrid() {
        const columns = [
            { id: 'value', title: 'Pages', sortable: false, weight: 50 },
        ];
        const dataGrid = new DataGrid.DataGrid.DataGridImpl({
            displayName: 'page path',
            columns,
            editCallback: undefined,
            refreshCallback: undefined,
            deleteCallback: undefined,
        });
        dataGrid.setStriped(true);
        const dataGridWidget = dataGrid.asWidget();
        dataGridWidget.show(this.element);
        dataGridWidget.registerRequiredCSS(appDataPanelStyles);
        this.editorView.setSidebarWidget(dataGridWidget);
        return dataGrid;
    }
    createJsonEditor() {
        this.editorView.setMainWidget(this.jsonEditorWidget);
        // @ts-ignore
        const appendRefreshButton = (editorInstance) => {
            const icon = UI.Icon.Icon.create('refresh');
            icon.style.float = 'left';
            icon.style.marginTop = '3px';
            icon.addEventListener('click', () => {
                this.pollRealtimeData().catch(() => { });
            }, false);
            UI.Tooltip.Tooltip.install(icon, 'Refresh');
            editorInstance.menu.insertBefore(icon, editor.menu.children[0]);
        };
        // @ts-ignore
        const editor = new JSONEditor(this.jsonEditorWidget.contentElement, {
            mode: 'tree',
            modes: ['tree', 'code'],
            enableTransform: false,
            enableSort: false,
            onChange: () => {
                try {
                    const newData = editor.get();
                    const updateData = {};
                    updateData[this.currentPagePath] = newData;
                    this.appData[this.currentPagePath] = newData;
                    this.updateAppData({ data: updateData });
                }
                catch (err) {
                    //
                }
            },
            onModeChange: () => {
                appendRefreshButton(editor);
            },
        });
        appendRefreshButton(editor);
        return editor;
    }
    addPagePath(page) {
        if (!page) {
            return;
        }
        const rootNode = this.pagePathGridImpl.rootNode();
        const children = rootNode.children;
        const isExisted = children.some(child => child.data.value === page);
        if (isExisted) {
            return true;
        }
        const childNode = new DataGrid.DataGrid.DataGridNode({ value: page }, false);
        childNode.selectable = true;
        rootNode.appendChild(childNode);
    }
    async pollRealtimeData() {
        const model = SDK.TargetManager.TargetManager.instance()
            .primaryPageTarget()
            ?.model(XhsAppDataModel);
        const data = await model?.getAppData();
        this.setAppData({ data: (data || {}) });
    }
    setAppData({ data }) {
        this.appData = data;
        const pagePaths = Object.keys(data);
        pagePaths.forEach(path => {
            this.addPagePath(path);
        });
        if (!this.currentPagePath) {
            this.currentPagePath = pagePaths[0];
        }
        const curPageData = data[this.currentPagePath];
        if (!deepEqual(curPageData, lastData)) {
            lastData = curPageData;
            this.jsonEditor.set(data[this.currentPagePath] || {});
        }
    }
    updateAppData = debounce((newData) => {
        const model = SDK.TargetManager.TargetManager.instance()
            .primaryPageTarget()
            ?.model(XhsAppDataModel);
        model?.updateAppData(newData).catch(() => { });
        ;
    }, 300);
    pageReload() {
        window.location.reload();
    }
    async doUpdate() {
        await this.pollRealtimeData();
    }
    wasShown() {
        super.wasShown();
        const model = SDK.TargetManager.TargetManager.instance()
            .primaryPageTarget()
            ?.model(XhsAppDataModel);
        if (model) {
            this.addEventListeners(model);
        }
        this.doUpdate().catch(() => { });
        intervalId = setInterval(() => {
            this.doUpdate().catch(() => { });
        }, 1000); // 1000 毫秒（1秒）为定时器间隔
    }
    willHide() {
        const model = SDK.TargetManager.TargetManager.instance()
            .primaryPageTarget()
            ?.model(XhsAppDataModel);
        if (model) {
            this.removeEventListeners(model);
            intervalId && clearInterval(intervalId);
        }
    }
    modelAdded(xhsAppDataModel) {
        if (this.isShowing()) {
            this.addEventListeners(xhsAppDataModel);
        }
    }
    modelRemoved(xhsAppDataModel) {
        this.removeEventListeners(xhsAppDataModel);
    }
    addEventListeners(xhsAppDataModel) {
        xhsAppDataModel.addEventListener("SetAppData" /* ModelEvents.SetAppData */, this.setAppData, this);
        xhsAppDataModel.addEventListener("PageReload" /* ModelEvents.PageReload */, this.pageReload, this);
    }
    removeEventListeners(xhsAppDataModel) {
        xhsAppDataModel.removeEventListener("SetAppData" /* ModelEvents.SetAppData */, this.setAppData, this);
        xhsAppDataModel.removeEventListener("PageReload" /* ModelEvents.PageReload */, this.pageReload, this);
    }
}
//# sourceMappingURL=AppDataPanel.js.map