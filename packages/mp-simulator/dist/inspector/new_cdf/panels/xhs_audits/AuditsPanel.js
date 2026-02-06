// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
import * as i18n from '../../core/i18n/i18n.js';
import * as SDK from '../../core/sdk/sdk.js';
import * as UI from '../../ui/legacy/legacy.js';
let xhsAuditsPanelInstance;
const UIStrings = {
    /**
     *@description enable Audits
     */
    enableAudits: '开启体验评分',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_audits/AuditsPanel.ts', UIStrings);
const i18nString = i18n.i18n.getLocalizedString.bind(undefined, str_);
export class AuditsPanel extends UI.Panel.Panel {
    // editorView: UI.SplitWidget.SplitWidget;
    // apiMockEditorWidget: UI.Widget.Widget;
    // ruleSelectWidget: UI.Widget.Widget;
    // @ts-ignore
    // mockRuleListSideBar: MockRuleListSideBar;
    // // @ts-ignore
    // mockRuleEditorContainer: MockRuleEditorContainer;
    displayed;
    // @ts-ignore
    rafId;
    static instance() {
        if (!xhsAuditsPanelInstance) {
            xhsAuditsPanelInstance = new AuditsPanel();
        }
        return xhsAuditsPanelInstance;
    }
    constructor() {
        super('xhs_audits');
        // this.editorView = new UI.SplitWidget.SplitWidget(true, false, 'xhsAuditsPanelSplitViewState', 225);
        // this.editorView.enableShowModeSaving();
        // this.editorView.show(this.element);
        // this.ruleSelectWidget = new UI.Widget.Widget(true);
        // this.ruleSelectWidget.registerRequiredCSS(checkboxTextLabelStyles);
        // this.ruleSelectWidget.registerRequiredCSS(apiMockRuleListStyles);
        // this.ruleSelectWidget.contentElement.classList.add('api-mock-rule-container');
        // this.editorView.setSidebarWidget(this.ruleSelectWidget);
        // this.apiMockEditorWidget = new UI.Widget.Widget(false);
        // this.apiMockEditorWidget.registerRequiredCSS(jsoneditorStyles);
        // this.apiMockEditorWidget.registerRequiredCSS(filterStyles);
        // this.apiMockEditorWidget.registerRequiredCSS(apiMockTypeSelectStyles);
        // this.apiMockEditorWidget.registerRequiredCSS(appDataWidgetStyles);
        // this.apiMockEditorWidget.registerRequiredCSS(apiMockContainerStyles);
        // this.apiMockEditorWidget.contentElement.classList.add('api-mock-container');
        // this.editorView.setMainWidget(this.apiMockEditorWidget);
        this.displayed = false;
    }
    getMainTarget() {
        return SDK.TargetManager.TargetManager.instance().primaryPageTarget();
    }
    init() {
        if (this.displayed) {
            return;
        }
        this.displayed = true;
    }
    async wasShown() {
    }
    willHide() {
    }
}
//# sourceMappingURL=AuditsPanel.js.map