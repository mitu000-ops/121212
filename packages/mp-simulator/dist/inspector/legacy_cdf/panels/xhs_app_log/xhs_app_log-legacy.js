// Copyright 2019 The Chromium Authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.
// @ts-nocheck
import * as NetworkForwardModule from './forward/forward.js';
import * as NetworkModule from './xhs_app_log.js';
self.XhsAppLog = self.XhsAppLog || {};
XhsAppLog = XhsAppLog || {};
/**
 * @constructor
 */
XhsAppLog.BinaryResourceView = NetworkModule.BinaryResourceView.BinaryResourceView;
/**
 * @constructor
 */
XhsAppLog.BlockedURLsPane = NetworkModule.BlockedURLsPane.BlockedURLsPane;
/**
 * @constructor
 */
XhsAppLog.EventSourceMessageNode = NetworkModule.EventSourceMessagesView.EventSourceMessageNode;
/**
 * @constructor
 */
XhsAppLog.NetworkConfigView = NetworkModule.NetworkConfigView.NetworkConfigView;
/** @type {!Array.<{title: string, values: !Array.<{title: string, value: string}>}>} */
XhsAppLog.NetworkConfigView._userAgentGroups = NetworkModule.NetworkConfigView.userAgentGroups;
/**
 * @constructor
 */
XhsAppLog.NetworkNode = NetworkModule.NetworkDataGridNode.NetworkNode;
/**
 * @constructor
 */
XhsAppLog.NetworkItemView = NetworkModule.NetworkItemView.NetworkItemView;
/**
 * @constructor
 */
XhsAppLog.NetworkLogView = NetworkModule.NetworkLogView.NetworkLogView;
XhsAppLog.NetworkLogView.isRequestFilteredOut = NetworkModule.NetworkLogView.isRequestFilteredOut;
XhsAppLog.NetworkLogView.HTTPRequestsFilter = NetworkModule.NetworkLogView.NetworkLogView.getHTTPRequestsFilter;
/** @enum {string} */
XhsAppLog.NetworkLogView.FilterType = NetworkForwardModule.UIFilter.FilterType;
/**
 * @constructor
 */
XhsAppLog.NetworkLogViewColumns = NetworkModule.NetworkLogViewColumns.NetworkLogViewColumns;
/**
 * @constructor
 */
XhsAppLog.NetworkOverview = NetworkModule.NetworkOverview.NetworkOverview;
/**
 * @constructor
 */
XhsAppLog.NetworkPanel = NetworkModule.NetworkPanel.NetworkPanel;
/**
 * @constructor
 */
XhsAppLog.SearchNetworkView = NetworkModule.NetworkPanel.SearchNetworkView;
/**
 * @constructor
 */
XhsAppLog.NetworkPanel.ContextMenuProvider = NetworkModule.NetworkPanel.ContextMenuProvider;
/**
 * @constructor
 */
XhsAppLog.NetworkPanel.RequestRevealer = NetworkModule.NetworkPanel.RequestRevealer;
/**
 * @constructor
 */
XhsAppLog.NetworkPanel.ActionDelegate = NetworkModule.NetworkPanel.ActionDelegate;
/**
 * @constructor
 */
XhsAppLog.NetworkTimeCalculator = NetworkModule.NetworkTimeCalculator.NetworkTimeCalculator;
/**
 * @constructor
 */
XhsAppLog.NetworkWaterfallColumn = NetworkModule.NetworkWaterfallColumn.NetworkWaterfallColumn;
/**
 * @constructor
 */
XhsAppLog.RequestHTMLView = NetworkModule.RequestHTMLView.RequestHTMLView;
/**
 * @constructor
 */
XhsAppLog.RequestHeadersView = NetworkModule.RequestHeadersView.RequestHeadersView;
/**
 * @constructor
 */
XhsAppLog.RequestPayloadView = NetworkModule.RequestPayloadView.RequestPayloadView;
/**
 * @constructor
 */
XhsAppLog.RequestPreviewView = NetworkModule.RequestPreviewView.RequestPreviewView;
/**
 * @constructor
 */
XhsAppLog.RequestResponseView = NetworkModule.RequestResponseView.RequestResponseView;
/**
 * @constructor
 */
XhsAppLog.RequestTimingView = NetworkModule.RequestTimingView.RequestTimingView;
/** @enum {string} */
XhsAppLog.RequestTimeRangeNames = NetworkModule.RequestTimingView.RequestTimeRangeNames;
/**
 * @constructor
 */
XhsAppLog.ResourceWebSocketFrameView = NetworkModule.ResourceWebSocketFrameView.ResourceWebSocketFrameView;
XhsAppLog.ResourceWebSocketFrameNode = NetworkModule.ResourceWebSocketFrameView.ResourceWebSocketFrameNode;
/**
 * @constructor
 */
XhsAppLog.SignedExchangeInfoView = NetworkModule.SignedExchangeInfoView.SignedExchangeInfoView;
//# sourceMappingURL=xhs_app_log-legacy.js.map