// Copyright 2024 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
/* eslint-disable rulesdir/es_modules_import */
import * as Common from '../../core/common/common.js';
import * as DOMExtension from '../../core/dom_extension/dom_extension.js';
import * as Host from '../../core/host/host.js';
import * as i18n from '../../core/i18n/i18n.js';
import * as SDK from '../../core/sdk/sdk.js';
import * as UI from '../../ui/legacy/legacy.js';
import * as ThemeSupport from '../../ui/legacy/theme_support/theme_support.js';
import softContextMenuStyles from '../../ui/legacy/softContextMenu.css.legacy.js';
import checkboxTextLabelStyles from '../../ui/legacy/checkboxTextLabel.css.legacy.js';
import jsoneditorStyles from '../../third_party/jsoneditor/jsoneditor.css.legacy.js';
import apiMockRuleListStyles from './apiMockRuleList.css.legacy.js';
import filterStyles from '../../ui/legacy/filter.css.legacy.js';
import apiMockTypeSelectStyles from './apiMockTypeSelect.css.legacy.js';
import appDataWidgetStyles from '../xhs_app_data/appDataWidget.css.legacy.js';
import apiMockContainerStyles from './apiMockContainer.css.legacy.js';
let xhsApiMockPanelInstance;
const UIStrings = {
    /**
     *@description enable Mock
     */
    enableMock: '开启 Api Mock',
};
const str_ = i18n.i18n.registerUIStrings('panels/xhs_api_mock/ApiMockPanel.ts', UIStrings);
const i18nString = i18n.i18n.getLocalizedString.bind(undefined, str_);
export function uniqueId() {
    const randomString = 'xxxxxxxx-xxxxxxxx-xxxxxxxx-xxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
    return `${randomString}`;
}
const mockConfig = {
    useApiMock: false,
    apiMockConfig: {
        globalOpen: true,
        rules: [],
    },
};
const API_TYPE_ITEMS = [
    'request',
    'downloadFile',
    'getLocation',
    'checkSession',
    'requestPayment',
    'startSoterAuthentication',
    'checkIsSupportSoterAuthentication',
    'checkIsSoterEnrolledInDevice',
    'startBeaconDiscovery',
    'stopBeaconDiscovery',
    'getBeacons',
    'startWifi',
    'stopWifi',
    'getConnectedWifi',
    'connectWifi',
    'getBLEDeviceServices',
    'getBLEDeviceCharacteristics',
    'createBLEConnection',
    'closeBLEConnection',
    'writeBLECharacteristicValue',
    'startBluetoothDevicesDiscovery',
    'stopBluetoothDevicesDiscovery',
    'openBluetoothAdapter',
    'getConnectedBluetoothDevices',
    'getBluetoothDevices',
    'getBluetoothAdapterState',
    'closeBluetoothAdapter',
    'stopHCE',
    'startHCE',
    'sendHCEMessage',
    'getHCEState',
    'setBackgroundFetchToken',
    'getBackgroundFetchToken',
    'getBackgroundFetchData',
];
const MATCH_PARAM_KEY_BY_TYPE = {
    request: ['url', 'data', 'header', 'method', 'dataType', 'responseType'],
    downloadFile: ['url', 'header', 'filePath'],
    getLocation: ['type', 'altitude', 'isHighAccuracy', 'highAccuracyExpireTime'],
    checkSession: [],
    requestPayment: ['timeStamp', 'nonceStr', 'package', 'signType', 'paySign'],
    startSoterAuthentication: ['requestAuthModes', 'challenge', 'authContent'],
    checkIsSupportSoterAuthentication: [],
    checkIsSoterEnrolledInDevice: ['checkAuthMode'],
    startBeaconDiscovery: ['uuids', 'ignoreBluetoothAvailable'],
    stopBeaconDiscovery: [],
    getBeacons: [],
    startWifi: [],
    stopWifi: [],
    getConnectedWifi: [],
    connectWifi: ['SSID', 'BSSID', 'password'],
    getBLEDeviceServices: ['deviceId'],
    getBLEDeviceCharacteristics: ['deviceId', 'serviceId'],
    createBLEConnection: ['deviceId', 'timeout'],
    closeBLEConnection: ['deviceId'],
    writeBLECharacteristicValue: ['deviceId', 'serviceId', 'characteristicId', 'value'],
    startBluetoothDevicesDiscovery: ['services', 'allowDuplicatesKey', 'interval'],
    stopBluetoothDevicesDiscovery: [],
    openBluetoothAdapter: [],
    getConnectedBluetoothDevices: ['services'],
    getBluetoothDevices: [],
    getBluetoothAdapterState: [],
    closeBluetoothAdapter: [],
    stopHCE: [],
    startHCE: ['aid_list'],
    sendHCEMessage: ['data'],
    getHCEState: [],
    setBackgroundFetchToken: ['token'],
    getBackgroundFetchToken: [],
    getBackgroundFetchData: ['fetchType'],
};
const API_TYPE_RETURN = {
    request: {
        'data': '',
        'statusCode': '',
        'header': '',
    },
    downloadFile: {
        'tempFilePath': '',
        'filePath': '',
        'statusCode': '',
    },
    getLocation: {
        'latitude': '',
        'longitude': '',
        'speed': '',
        'accuracy': '',
        'altitude': '',
        'verticalAccuracy': '',
        'horizontalAccuracy': '',
    },
    checkSession: {},
    requestPayment: {},
    startSoterAuthentication: {
        'authMode': '',
        'resultJSON': '',
        'resultJSONSignature': '',
        'errCode': '',
        'errMsg': '',
    },
    checkIsSupportSoterAuthentication: {
        'supportMode': '',
    },
    checkIsSoterEnrolledInDevice: {
        'isEnrolled': '',
        'errMsg': '',
    },
    startBeaconDiscovery: {},
    stopBeaconDiscovery: {},
    getBeacons: {
        'beacons': '',
    },
    startWifi: {},
    stopWifi: {},
    getConnectedWifi: {
        'wifi': '',
    },
    connectWifi: {},
    getBLEDeviceServices: {
        'services': '',
    },
    getBLEDeviceCharacteristics: {
        'characteristics': '',
    },
    createBLEConnection: {},
    closeBLEConnection: {},
    writeBLECharacteristicValue: {},
    startBluetoothDevicesDiscovery: {},
    stopBluetoothDevicesDiscovery: {},
    openBluetoothAdapter: {},
    getConnectedBluetoothDevices: {
        'devices': '',
    },
    getBluetoothDevices: {
        'devices': '',
    },
    getBluetoothAdapterState: {
        'discovering': '',
        'available': '',
    },
    closeBluetoothAdapter: {},
    stopHCE: {},
    startHCE: {},
    sendHCEMessage: {},
    getHCEState: {},
    setBackgroundFetchToken: {},
    getBackgroundFetchToken: {},
    getBackgroundFetchData: {},
};
const MATCH_STRING_TYPE = [
    // {name: '正则匹配', value: 'regRex'},
    { name: '全匹配', value: 'string' },
];
class BeerMenu {
    contentElement;
    highlightedMenuItemElement;
    detailsForElementMap;
    items;
    itemSelectCallback;
    widget;
    constructor(items, itemSelectCallback) {
        this.widget = new UI.Widget.Widget(true);
        this.widget.registerRequiredCSS(softContextMenuStyles);
        this.widget.element.style.position = 'absolute';
        this.widget.element.style.left = '3px';
        this.widget.element.style.zIndex = '5';
        this.widget.element.style.maxHeight = '200px';
        this.widget.element.style.overflowY = 'auto';
        const contentElement = this.widget.contentElement.createChild('div', 'soft-context-menu');
        UI.ARIAUtils.markAsMenu(contentElement);
        contentElement.tabIndex = -1;
        this.contentElement = contentElement;
        this.highlightedMenuItemElement = null;
        this.itemSelectCallback = itemSelectCallback;
        this.detailsForElementMap = new WeakMap();
        this.items = items;
        items.forEach(item => {
            contentElement.appendChild(this.createMenuItem(item));
        });
        this.checkHideMenu();
    }
    createMenuItem(item) {
        const menuItemElement = document.createElement('div');
        menuItemElement.classList.add('soft-context-menu-item');
        menuItemElement.tabIndex = -1;
        UI.ARIAUtils.markAsMenuItem(menuItemElement);
        const checkMarkElement = UI.Icon.Icon.create('checkmark', 'checkmark');
        menuItemElement.appendChild(checkMarkElement);
        if (!item.checked) {
            checkMarkElement.style.opacity = '0';
        }
        UI.UIUtils.createTextChild(menuItemElement, item.name);
        menuItemElement.addEventListener('mousedown', this.menuItemMouseDown.bind(this), false);
        menuItemElement.addEventListener('mouseup', this.menuItemMouseUp.bind(this), false);
        menuItemElement.addEventListener('mouseover', this.menuItemMouseOver.bind(this), false);
        menuItemElement.addEventListener('mouseleave', this.menuItemMouseLeave.bind(this), false);
        this.detailsForElementMap.set(menuItemElement, item);
        return menuItemElement;
    }
    triggerAction(target, event) {
        const item = this.detailsForElementMap.get(target);
        this.itemSelectCallback(item, event);
    }
    highlightMenuItem(menuItemElement) {
        if (this.highlightedMenuItemElement === menuItemElement) {
            return;
        }
        if (this.highlightedMenuItemElement) {
            this.highlightedMenuItemElement.classList.remove('force-white-icons');
            this.highlightedMenuItemElement.classList.remove('soft-context-menu-item-mouse-over');
        }
        this.highlightedMenuItemElement = menuItemElement;
        if (this.highlightedMenuItemElement) {
            if (ThemeSupport.ThemeSupport.instance().hasTheme() || Host.Platform.isMac()) {
                this.highlightedMenuItemElement.classList.add('force-white-icons');
            }
            this.highlightedMenuItemElement.classList.add('soft-context-menu-item-mouse-over');
            this.highlightedMenuItemElement.focus();
        }
    }
    menuItemMouseDown(event) {
        event.consume(true);
    }
    menuItemMouseUp(event) {
        this.triggerAction(event.target, event);
        event.consume();
    }
    menuItemMouseOver(event) {
        this.highlightMenuItem(event.target);
    }
    menuItemMouseLeave() {
        this.highlightMenuItem(null);
    }
    show(element) {
        this.widget.show(element);
    }
    renderItems(items) {
        DOMExtension.DOMExtension.originalRemoveChildren.call(this.contentElement);
        this.items = items;
        this.detailsForElementMap = new WeakMap();
        items.forEach(item => {
            this.contentElement.appendChild(this.createMenuItem(item));
        });
        this.checkHideMenu();
    }
    checkHideMenu() {
        if (this.items.length === 0) {
            this.widget.element.style.display = 'none';
        }
        else {
            this.widget.element.style.display = 'block';
        }
    }
}
class InputSelect {
    filterInputElement;
    beerMenu;
    items;
    itemSelectCallback;
    inputContainerElement;
    contentElement;
    isMenuShown;
    constructor(items, itemSelectCallback) {
        this.items = items;
        const contentElement = document.createElement('div');
        contentElement.classList.add('input-search-container');
        this.contentElement = contentElement;
        const inputWrapper = document.createElement('div');
        inputWrapper.classList.add('filter-text-filter');
        const inputContainer = inputWrapper.createChild('div', 'filter-input-container');
        this.inputContainerElement = inputContainer;
        this.filterInputElement = inputContainer.createChild('input', 'filter-input-field');
        const errorHint = inputContainer.createChild('span', 'error-hint');
        UI.UIUtils.createTextChild(errorHint, '请输入支持 Mock 的 API');
        contentElement.appendChild(inputWrapper);
        this.filterInputElement.addEventListener('click', this.onInputClick.bind(this), false);
        this.filterInputElement.addEventListener('input', this.onInputChange.bind(this), false);
        this.filterInputElement.addEventListener('blur', this.onInputBlur.bind(this), false);
        this.itemSelectCallback = (item, event) => {
            this.filterInputElement.value = item.name;
            itemSelectCallback(item, event);
        };
        this.isMenuShown = false;
        const menu = new BeerMenu(this.items, this.itemSelectCallback);
        this.beerMenu = menu;
        document.addEventListener('click', this.hideMenu, false);
    }
    hideMenu = (event) => {
        if (event.target !== this.filterInputElement || event.target !== this.beerMenu.widget.contentElement) {
            this.beerMenu.widget.detach();
            this.isMenuShown = false;
        }
    };
    focus() {
        this.filterInputElement.focus();
    }
    show(parentElement) {
        parentElement.appendChild(this.contentElement);
    }
    onInputClick(event) {
        event.stopPropagation();
        if (this.isMenuShown) {
            return;
        }
        this.beerMenu.show(this.contentElement);
        this.isMenuShown = true;
    }
    onInputChange(event) {
        const value = event.target.value;
        const filteredItems = this.items.filter(item => item.name.includes(value));
        this.beerMenu.renderItems(filteredItems);
    }
    onInputBlur(event) {
        const value = event.target.value;
        this.itemSelectCallback({ name: value, value }, event);
    }
}
class BeerRatioGroup {
    contentElement;
    items;
    radioElementSet;
    constructor(items, itemSelectedCallback) {
        this.contentElement = document.createElement('div');
        this.contentElement.classList.add('radio-group');
        this.items = items;
        this.radioElementSet = new Set();
        items.forEach(item => {
            const itemContainer = document.createElement('div');
            itemContainer.classList.add('radio-group-item');
            const input = itemContainer.createChild('input');
            input.type = 'radio';
            input.name = item.name;
            input.value = item.value;
            input.id = item.name;
            input.checked = Boolean(item.checked);
            input.addEventListener('click', (event) => {
                this.radioElementSet.forEach(radio => {
                    radio.checked = false;
                });
                input.checked = true;
                itemSelectedCallback(item, event);
            }, false);
            this.radioElementSet.add(input);
            const labelElement = itemContainer.createChild('label');
            labelElement.setAttribute('for', item.name);
            UI.UIUtils.createTextChild(labelElement, item.name);
            this.contentElement.appendChild(itemContainer);
        });
    }
    show(parentElement) {
        parentElement.appendChild(this.contentElement);
    }
}
class MockRuleListSideBar extends Common.ObjectWrapper.ObjectWrapper {
    ruleContentElement;
    toolbarElement;
    unnamedRuleCount;
    selectedRuleElement;
    // @ts-ignore
    checkboxElement;
    constructor() {
        super();
        this.toolbarElement = document.createElement('section');
        this.toolbarElement.classList.add('api-mock-rule-toolbar');
        this.createToolbar();
        this.ruleContentElement = document.createElement('section');
        this.ruleContentElement.classList.add('api-mock-rule-list');
        this.unnamedRuleCount = 0;
        this.selectedRuleElement = null;
    }
    createToolbar() {
        const section = this.toolbarElement;
        const onUseApiMockChanged = (event) => {
            const checked = event.target.checked;
            mockConfig.useApiMock = Boolean(checked);
        };
        const checkBox = MockRuleListSideBar.createCheckbox(i18nString(UIStrings.enableMock));
        checkBox.checkboxElement.addEventListener('change', onUseApiMockChanged, false);
        checkBox.checkboxElement.checked = mockConfig.useApiMock;
        section.appendChild(checkBox.contentElement);
        const addIcon = UI.Icon.Icon.create('plus');
        addIcon.addEventListener('click', () => {
            const initRule = {
                ruleId: uniqueId(),
                ruleName: `未命名规则${this.unnamedRuleCount > 0 ? this.unnamedRuleCount : ''}`,
                apiName: '',
                enable: true,
                verifyFail: true,
                filterList: [
                    {
                        propName: '',
                        propRegString: '',
                        filterId: uniqueId(),
                        matchType: 'string',
                    },
                ],
                returnConfig: {
                    returnType: 'succ',
                    generateType: 'manual',
                    manual: {
                        succ: { 'resStr': '{}' },
                        fail: {
                            resStr: '{\n  "errMsg": "request:fail 填写错误信息"\n}',
                        },
                    },
                    template: {
                        succ: {
                            templateStr: '{\n  "data": "",\n  "statusCode": "",\n  "header": ""\n}',
                        },
                        fail: {
                            templateStr: '{\n  "errMsg": "request:fail 填写错误信息"\n}',
                        },
                    },
                },
            };
            mockConfig.apiMockConfig.rules.unshift(initRule);
            const ruleElement = this.createRuleElement(initRule, true);
            if (this.ruleContentElement.children.length) {
                this.ruleContentElement.insertBefore(ruleElement, this.ruleContentElement.children[0]);
            }
            else {
                this.ruleContentElement.appendChild(ruleElement);
            }
            this.unnamedRuleCount += 1;
            // @ts-ignore
            this.dispatchEventToListeners('mockApi.selectRule', initRule);
        }, false);
        section.appendChild(addIcon);
    }
    static createCheckbox(label) {
        const span = document.createElement('span');
        span.classList.add('dt-checkbox');
        const input = span.createChild('input');
        input.type = 'checkbox';
        input.setAttribute('aria-label', label);
        const labelElement = span.createChild('label', 'dt-checkbox-text');
        UI.UIUtils.createTextChild(labelElement, label);
        return {
            contentElement: span,
            checkboxElement: input,
            textElement: labelElement,
        };
    }
    createRuleElement(rule, selected = false) {
        const checkBox = MockRuleListSideBar.createCheckbox(rule.ruleName);
        const warningIcon = UI.Icon.Icon.create('cross-circle', 'action-error');
        checkBox.contentElement.appendChild(warningIcon);
        checkBox.checkboxElement.checked = rule.enable;
        checkBox.checkboxElement.addEventListener('change', (event) => {
            const checked = event.target.checked;
            rule.enable = checked;
        }, false);
        const editingCommitted = (element, newString, oldString) => {
            if (newString === oldString) {
                return;
            }
            if (oldString === '未命名规则' && newString !== '未命名规则') {
                this.unnamedRuleCount -= 1;
            }
            rule.ruleName = newString;
        };
        const editingCancelled = () => { };
        checkBox.textElement.addEventListener('dblclick', () => {
            UI.InplaceEditor.InplaceEditor.startEditing(checkBox.textElement, new UI.InplaceEditor.Config(editingCommitted, editingCancelled));
        }, false);
        const item = document.createElement('div');
        item.classList.add('api-mock-rule-item');
        item.id = rule.ruleId;
        item.appendChild(checkBox.contentElement);
        if (rule.verifyFail) {
            item.classList.add('error');
        }
        const actionGroupElement = document.createElement('div');
        actionGroupElement.classList.add('action-group');
        const upIcon = UI.Icon.Icon.create('step-out');
        upIcon.addEventListener('click', () => {
            const index = mockConfig.apiMockConfig.rules.findIndex(r => r.ruleId === rule.ruleId);
            if (index === -1 || index === 0) {
                return;
            }
            const toMoveItem = mockConfig.apiMockConfig.rules.splice(index, 1)[0];
            if (toMoveItem) {
                mockConfig.apiMockConfig.rules.splice(index - 1, 0, toMoveItem);
            }
            if (this.ruleContentElement.children[index - 1]) {
                this.ruleContentElement.children[index - 1].before(item);
            }
        }, false);
        const downIcon = UI.Icon.Icon.create('step-into');
        downIcon.addEventListener('click', () => {
            const index = mockConfig.apiMockConfig.rules.findIndex(r => r.ruleId === rule.ruleId);
            if (index === -1 || index === mockConfig.apiMockConfig.rules.length - 1) {
                return;
            }
            const toMoveItem = mockConfig.apiMockConfig.rules.splice(index, 1)[0];
            if (toMoveItem) {
                mockConfig.apiMockConfig.rules.splice(index + 1, 0, toMoveItem);
            }
            if (this.ruleContentElement.children[index + 1]) {
                this.ruleContentElement.children[index + 1].after(item);
            }
        }, false);
        const clearIcon = UI.Icon.Icon.create('clear', 'action');
        clearIcon.addEventListener('click', event => {
            event.stopPropagation();
            let index = mockConfig.apiMockConfig.rules.findIndex(r => r.ruleId === rule.ruleId);
            if (index > -1) {
                mockConfig.apiMockConfig.rules.splice(index, 1);
                this.ruleContentElement.removeChild(item);
            }
            if (index >= this.ruleContentElement.children.length) {
                index -= 1;
            }
            const toClickElement = this.ruleContentElement.children[index];
            if (toClickElement) {
                toClickElement.click();
            }
            else {
                // @ts-ignore
                this.dispatchEventToListeners('mockApi.selectRule', null);
            }
        }, false);
        actionGroupElement.appendChild(upIcon);
        actionGroupElement.appendChild(downIcon);
        actionGroupElement.appendChild(clearIcon);
        item.appendChild(actionGroupElement);
        item.addEventListener('click', () => {
            if (this.selectedRuleElement === item) {
                return;
            }
            if (this.selectedRuleElement) {
                this.selectedRuleElement.classList.remove('active');
            }
            if (this.selectedRuleElement !== item) {
                item.classList.add('active');
            }
            this.selectedRuleElement = item;
            // @ts-ignore
            this.dispatchEventToListeners('mockApi.selectRule', rule);
        }, false);
        if (selected) {
            item.click();
        }
        return item;
    }
    show(parentElement) {
        mockConfig.apiMockConfig.rules.forEach((rule, i) => {
            this.ruleContentElement.appendChild(this.createRuleElement(rule, i === 0));
        });
        parentElement.appendChild(this.toolbarElement);
        parentElement.appendChild(this.ruleContentElement);
    }
    verify() {
        const verifyMap = mockConfig.apiMockConfig.rules.reduce((acc, cur) => {
            acc[cur.ruleId] = cur.verifyFail;
            return acc;
        }, {});
        [...this.ruleContentElement.children].forEach(item => {
            if (verifyMap[item.id]) {
                item.classList.add('error');
            }
            else {
                item.classList.remove('error');
            }
        });
    }
}
class ParamsMatchRuleContainer extends Common.ObjectWrapper.ObjectWrapper {
    contentElement;
    filterList;
    paramsMathRuleGroupElement;
    filterConfigElementSet;
    filterConfigElementWeakMap;
    rule;
    constructor(rule) {
        super();
        this.rule = rule;
        this.filterList = rule.filterList || [];
        this.contentElement = document.createElement('section');
        this.contentElement.classList.add('api-mock-params-match-container');
        const paramsMathRuleTitle = this.contentElement.createChild('p', 'title');
        UI.UIUtils.createTextChild(paramsMathRuleTitle, '参数匹配规则');
        const paramsMathRuleSubtitle = this.contentElement.createChild('p', 'subtitle');
        UI.UIUtils.createTextChild(paramsMathRuleSubtitle, '如果不配置匹配规则，所有该 API 的调用都会返回模拟数据');
        this.paramsMathRuleGroupElement =
            this.contentElement.createChild('div', 'api-mock-params-match-group');
        this.filterConfigElementSet = new Set();
        this.filterConfigElementWeakMap = new WeakMap();
        this.filterList.forEach(filterConfig => {
            this.createParamMathRuleElement(filterConfig);
        });
    }
    createParamMathRuleElement(filterConfig) {
        const paramMathRuleElement = document.createElement('div');
        paramMathRuleElement.classList.add('param-match-rule-item');
        // 匹配规则
        const selectMatchType = document.createElement('select');
        selectMatchType.classList.add('chrome-select');
        MATCH_STRING_TYPE.forEach(o => {
            const opt = new Option(o.name);
            opt.value = o.value;
            opt.text = o.name;
            if (filterConfig.matchType === o.value) {
                opt.selected = true;
            }
            selectMatchType.appendChild(opt);
        });
        selectMatchType.addEventListener('change', (event) => {
            const value = event.target.value;
            filterConfig.matchType = value;
        }, false);
        paramMathRuleElement.appendChild(selectMatchType);
        // 匹配参数名称
        const itemSelectCallback2 = (item) => {
            filterConfig.propName = item.value;
        };
        const paramKeys = (MATCH_PARAM_KEY_BY_TYPE[this.rule.apiName] || []).map(key => ({ name: key, value: key }));
        const inputSelect = new InputSelect(paramKeys, itemSelectCallback2);
        inputSelect.filterInputElement.placeholder = '参数名';
        inputSelect.filterInputElement.value = filterConfig.propName;
        inputSelect.contentElement.style.width = '120px';
        inputSelect.filterInputElement.style.height = '22px';
        inputSelect.filterInputElement.addEventListener('change', (event) => {
            const value = event.target.value;
            filterConfig.propName = value;
        }, false);
        inputSelect.show(paramMathRuleElement);
        // 输入框
        const input = UI.UIUtils.createInput();
        input.placeholder = '参数值';
        input.value = filterConfig.propRegString;
        input.addEventListener('change', (event) => {
            const value = event.target.value;
            filterConfig.propRegString = value;
        }, false);
        paramMathRuleElement.appendChild(input);
        const addIcon = UI.Icon.Icon.create('plus');
        paramMathRuleElement.appendChild(addIcon);
        addIcon.addEventListener('click', () => {
            const initFilterConfig = {
                propName: '',
                propRegString: '',
                filterId: uniqueId(),
                matchType: 'string',
            };
            this.createParamMathRuleElement(initFilterConfig);
            this.filterList.push(initFilterConfig);
        }, false);
        const clearIcon = UI.Icon.Icon.create('clear');
        clearIcon.addEventListener('click', () => {
            if (this.filterList.length === 1) {
                return;
            }
            this.paramsMathRuleGroupElement.removeChild(paramMathRuleElement);
            const index = this.filterList.findIndex(f => f.filterId === filterConfig.filterId);
            if (index > -1) {
                this.filterList.splice(index, 1);
            }
        }, false);
        paramMathRuleElement.appendChild(clearIcon);
        this.paramsMathRuleGroupElement.appendChild(paramMathRuleElement);
    }
    show(parentElement) {
        parentElement.appendChild(this.contentElement);
    }
    changeSelectOptions(item) {
        const paramType = item.value;
        // @ts-ignore
        const types = MATCH_PARAM_KEY_BY_TYPE[paramType] || [];
        this.filterConfigElementSet.forEach(selectElement => {
            DOMExtension.DOMExtension.originalRemoveChildren.call(selectElement);
            const optElement = new Option('参数名');
            optElement.hidden = true;
            selectElement.appendChild(optElement);
            const config = this.filterConfigElementWeakMap.get(selectElement);
            types.forEach(t => {
                const optElement = new Option(t);
                if (config && t === config.propName) {
                    optElement.selected = true;
                }
                selectElement.appendChild(optElement);
            });
            if (config && !types.includes(config.propName)) {
                config.propName = '';
            }
        });
    }
    verify() {
    }
    refresh() {
        DOMExtension.DOMExtension.originalRemoveChildren.call(this.paramsMathRuleGroupElement);
        this.filterList.forEach(filterConfig => {
            this.createParamMathRuleElement(filterConfig);
        });
    }
}
class MockRuleEditorContainer extends Common.ObjectWrapper.ObjectWrapper {
    contentElement;
    // @ts-ignore
    selectMathParamElements;
    // @ts-ignore
    returnJsonEditor;
    // @ts-ignore
    paramsMatchRuleContainer;
    constructor() {
        super();
        this.contentElement = document.createElement('div');
        // @ts-ignore
        this.contentElement.classList.add('api-mock-editor-container');
        this.selectMathParamElements = new Set();
    }
    show(parentElement) {
        parentElement.appendChild(this.contentElement);
    }
    createApiDetail(rule) {
        DOMExtension.DOMExtension.originalRemoveChildren.call(this.contentElement);
        if (this.returnJsonEditor) {
            this.returnJsonEditor.destroy();
            this.returnJsonEditor = null;
        }
        if (!rule) {
            return;
        }
        // API 信息
        const mockEditorInfoGroup = this.contentElement.createChild('section', 'api-mock-editor-info-group');
        const infoTitle = mockEditorInfoGroup.createChild('p', 'title');
        infoTitle.innerText = 'API 信息';
        const apiSelectGroup = mockEditorInfoGroup.createChild('div', 'mock-line api-mock-editor-type-select');
        const apiSelectInfoTextElement = apiSelectGroup.createChild('span', 'title');
        apiSelectInfoTextElement.innerText = 'API 接口';
        const paramsMatchRuleContainer = new ParamsMatchRuleContainer(rule);
        const verifyCallback = () => {
            // @ts-ignore
            if (!MATCH_PARAM_KEY_BY_TYPE[rule.apiName]) {
                rule.verifyFail = true;
                inputSelect.inputContainerElement.classList.add('error');
            }
            else {
                inputSelect.inputContainerElement.classList.remove('error');
                rule.verifyFail = false;
            }
            // @ts-ignore
            this.dispatchEventToListeners('mockApi.ruleVerify');
        };
        const changeApiName = (value) => {
            rule.apiName = value;
            rule.returnConfig.manual.succ.resStr = JSON.stringify(API_TYPE_RETURN[rule.apiName] || {});
            rule.returnConfig.manual.fail.resStr = JSON.stringify({ errMsg: `${rule.apiName}:fail 填写错误信息` });
            rule.returnConfig.template.succ.templateStr = JSON.stringify(API_TYPE_RETURN[rule.apiName] || {});
            rule.returnConfig.template.fail.templateStr = JSON.stringify({ errMsg: `${rule.apiName}:fail 填写错误信息` });
            this.renderJsonEditorContent(rule);
            // @ts-ignore
            this.dispatchEventToListeners('mockApi.ruleNameChange');
            verifyCallback();
        };
        const itemSelectCallback = (item) => {
            changeApiName(item.value);
        };
        const inputSelect = new InputSelect(API_TYPE_ITEMS.map(key => ({ name: key, value: key, enabled: true })), itemSelectCallback);
        inputSelect.filterInputElement.value = rule.apiName;
        if (rule.verifyFail) {
            inputSelect.inputContainerElement.classList.add('error');
        }
        inputSelect.filterInputElement.addEventListener('change', (event) => {
            const value = event.target.value;
            changeApiName(value);
        }, false);
        inputSelect.show(apiSelectGroup);
        // 参数匹配规则
        paramsMatchRuleContainer.show(this.contentElement);
        this.paramsMatchRuleContainer = paramsMatchRuleContainer;
        // 模拟返回
        const mockReturnsContainer = this.contentElement.createChild('section', 'api-mock-returns-container');
        const mockReturnsTitle = mockReturnsContainer.createChild('p', 'title');
        UI.UIUtils.createTextChild(mockReturnsTitle, '模拟返回');
        const successOrFailContainer = mockReturnsContainer.createChild('div', 'mock-line success-or-fail');
        // 模拟回调
        const mockCbLabel = successOrFailContainer.createChild('span', 'title');
        UI.UIUtils.createTextChild(mockCbLabel, '模拟回调');
        const mockReturnJSONEditorRootElement = document.createElement('div');
        mockReturnJSONEditorRootElement.style.flex = '1';
        // @ts-ignore
        this.returnJsonEditor = new JSONEditor(mockReturnJSONEditorRootElement, {
            mode: 'code',
            enableTransform: false,
            enableSort: false,
            onChange: () => {
                try {
                    const newData = this.returnJsonEditor.get();
                    // this.updateAppData(newData);
                    const dataString = JSON.stringify(newData);
                    const key = rule.returnConfig.generateType === 'manual' ? 'resStr' : 'templateStr';
                    // @ts-ignore
                    rule.returnConfig[rule.returnConfig.generateType][rule.returnConfig.returnType][key] = dataString;
                }
                catch (err) {
                    //
                }
            },
        });
        const successOrFailRadioSelectedCallback = (item) => {
            rule.returnConfig.returnType = item.value;
            this.renderJsonEditorContent(rule);
        };
        const successOrFailRadioGroup = new BeerRatioGroup([
            { name: 'Success', value: 'succ', checked: rule.returnConfig.returnType === 'succ' },
            { name: 'Fail', value: 'fail', checked: rule.returnConfig.returnType === 'fail' },
        ], successOrFailRadioSelectedCallback);
        successOrFailRadioGroup.show(successOrFailContainer);
        // 数据生成
        const mockReturnDataContainer = mockReturnsContainer.createChild('div', 'mock-line data-return');
        const mockReturnDataLabel = mockReturnDataContainer.createChild('span', 'title');
        UI.UIUtils.createTextChild(mockReturnDataLabel, '数据生成');
        const successOrFailRadioSelectedCallback2 = (item) => {
            rule.returnConfig.generateType = item.value;
            const config = rule.returnConfig[rule.returnConfig.generateType][rule.returnConfig.returnType];
            let jsonResult = {};
            try {
                jsonResult = JSON.parse(config.resStr || config.templateStr || '{}');
            }
            catch (error) {
                //
            }
            this.returnJsonEditor.set(jsonResult);
        };
        const mockReturnDataRadioGroup = new BeerRatioGroup([
            { name: '自定义', value: 'manual', checked: rule.returnConfig.generateType === 'manual' },
            // {name: '数据模版', value: 'template', checked: rule.returnConfig.generateType === 'template'},
        ], successOrFailRadioSelectedCallback2);
        mockReturnDataRadioGroup.show(mockReturnDataContainer);
        // jsoneditor container
        const mockReturnJSONEditorContainer = mockReturnsContainer.createChild('div', 'mock-line json-editor');
        mockReturnJSONEditorContainer.createChild('span', 'title');
        mockReturnJSONEditorContainer.appendChild(mockReturnJSONEditorRootElement);
    }
    renderJsonEditorContent(rule) {
        const config = rule.returnConfig[rule.returnConfig.generateType][rule.returnConfig.returnType];
        let jsonResult = {};
        try {
            jsonResult = JSON.parse(config.resStr || config.templateStr || '{}');
        }
        catch (error) {
            //
        }
        this.returnJsonEditor.set(jsonResult);
    }
}
export class APiMockPanel extends UI.Panel.Panel {
    editorView;
    apiMockEditorWidget;
    ruleSelectWidget;
    // @ts-ignore
    mockRuleListSideBar;
    // @ts-ignore
    mockRuleEditorContainer;
    displayed;
    // @ts-ignore
    rafId;
    static instance() {
        if (!xhsApiMockPanelInstance) {
            xhsApiMockPanelInstance = new APiMockPanel();
        }
        return xhsApiMockPanelInstance;
    }
    constructor() {
        super('xhs_api_mock');
        this.editorView = new UI.SplitWidget.SplitWidget(true, false, 'xhsApiMockPanelSplitViewState', 225);
        this.editorView.enableShowModeSaving();
        this.editorView.show(this.element);
        this.ruleSelectWidget = new UI.Widget.Widget(true);
        this.ruleSelectWidget.registerRequiredCSS(checkboxTextLabelStyles);
        this.ruleSelectWidget.registerRequiredCSS(apiMockRuleListStyles);
        this.ruleSelectWidget.contentElement.classList.add('api-mock-rule-container');
        this.editorView.setSidebarWidget(this.ruleSelectWidget);
        this.apiMockEditorWidget = new UI.Widget.Widget(false);
        this.apiMockEditorWidget.registerRequiredCSS(jsoneditorStyles);
        this.apiMockEditorWidget.registerRequiredCSS(filterStyles);
        this.apiMockEditorWidget.registerRequiredCSS(apiMockTypeSelectStyles);
        this.apiMockEditorWidget.registerRequiredCSS(appDataWidgetStyles);
        this.apiMockEditorWidget.registerRequiredCSS(apiMockContainerStyles);
        this.apiMockEditorWidget.contentElement.classList.add('api-mock-container');
        this.editorView.setMainWidget(this.apiMockEditorWidget);
        this.displayed = false;
    }
    getMainTarget() {
        return SDK.TargetManager.TargetManager.instance().primaryPageTarget();
    }
    init() {
        if (this.displayed) {
            return;
        }
        this.mockRuleListSideBar = new MockRuleListSideBar();
        this.mockRuleEditorContainer = new MockRuleEditorContainer();
        this.mockRuleListSideBar.addEventListener(
        // @ts-ignore
        'mockApi.selectRule', (data) => {
            this.mockRuleEditorContainer.createApiDetail(mockConfig.apiMockConfig.rules.find(r => r.ruleId === data.data.ruleId));
        }, false);
        // @ts-ignore
        this.mockRuleEditorContainer.addEventListener('mockApi.ruleVerify', () => {
            // this.mockRuleListSideBar.verify();
        });
        // @ts-ignore
        this.mockRuleEditorContainer.addEventListener('mockApi.ruleNameChange', () => {
            this.mockRuleEditorContainer.paramsMatchRuleContainer.refresh();
        });
        this.mockRuleListSideBar.show(this.ruleSelectWidget.contentElement);
        this.mockRuleEditorContainer.show(this.apiMockEditorWidget.contentElement);
        this.displayed = true;
    }
    async wasShown() {
        const { mockConfig: mockConfigResult } = await this.getMainTarget()?.xhsmpAgent().invoke_getApiMockConfig();
        Object.assign(mockConfig, mockConfigResult);
        // 初始化 mockConfig 后再渲染 DOM
        this.init();
        let last = 0; // timestamp of the last render() call
        const updateApiConfig = (now) => {
            // each 2 seconds call the createNewObject() function
            // if (!last || now - last >= 2000) {
            //   last = now;
            //   this.getMainTarget()?.xhsmpAgent().invoke_updateApiMockConfig({mockConfig});
            // }
            // this.rafId = requestAnimationFrame(updateApiConfig);
            this.getMainTarget()?.xhsmpAgent().invoke_updateApiMockConfig({ mockConfig });
        };
        this.rafId = requestAnimationFrame(updateApiConfig);
    }
    willHide() {
        cancelAnimationFrame(this.rafId);
    }
}
//# sourceMappingURL=ApiMockPanel.js.map