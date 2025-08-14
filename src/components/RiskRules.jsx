import React, { useState, useEffect } from "react";
import {
  ExclamationTriangleIcon,
  PlayIcon,
  PauseIcon,
  PencilIcon,
  TrashIcon,
  PlusIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CogIcon,
  ShieldCheckIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  ChartBarIcon,
  BoltIcon,
  EyeIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { riskRulesData } from "../utils/fakeData";

const RiskRules = () => {
  const [activeTab, setActiveTab] = useState("active-rules");
  const [selectedRule, setSelectedRule] = useState(null);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState({
    transaction: true,
    behavioral: true,
    payment: true,
    identity: true,
    geographic: true,
  });
  const [ruleFilters, setRuleFilters] = useState({
    status: "all",
    category: "all",
    severity: "all",
    priority: "all",
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Simulated data from props or context
  const [rulesData, setRulesData] = useState(riskRulesData);

  const tabs = [
    {
      key: "active-rules",
      label: "Active Rules",
      icon: PlayIcon,
      count: rulesData.activeRules?.length || 0,
    },
    {
      key: "rule-templates",
      label: "Rule Templates",
      icon: DocumentTextIcon,
      count: rulesData.ruleTemplates?.length || 0,
    },
    {
      key: "rule-analytics",
      label: "Rule Analytics",
      icon: ChartBarIcon,
      count: rulesData.rulePerformance?.length || 0,
    },
    {
      key: "rule-testing",
      label: "Rule Testing",
      icon: BoltIcon,
      count: rulesData.testResults?.length || 0,
    },
    {
      key: "rule-audit",
      label: "Rule Audit",
      icon: EyeIcon,
      count: rulesData.auditLogs?.length || 0,
    },
    {
      key: "rule-configuration",
      label: "Configuration",
      icon: CogIcon,
      count: rulesData.globalSettings ? 1 : 0,
    },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "transaction":
        return ChartBarIcon;
      case "behavioral":
        return ExclamationTriangleIcon;
      case "payment":
        return CogIcon;
      case "identity":
        return ShieldCheckIcon;
      case "geographic":
        return InformationCircleIcon;
      default:
        return CogIcon;
    }
  };

  const toggleCategory = (category) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleRuleToggle = (ruleId) => {
    setRulesData((prev) => ({
      ...prev,
      activeRules: prev.activeRules.map((rule) =>
        rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
      ),
    }));
  };

  const filteredRules =
    rulesData.activeRules?.filter((rule) => {
      if (ruleFilters.status !== "all") {
        if (ruleFilters.status === "enabled" && !rule.enabled) return false;
        if (ruleFilters.status === "disabled" && rule.enabled) return false;
      }
      if (
        ruleFilters.category !== "all" &&
        rule.category !== ruleFilters.category
      )
        return false;
      if (
        ruleFilters.severity !== "all" &&
        rule.severity !== ruleFilters.severity
      )
        return false;
      if (
        ruleFilters.priority !== "all" &&
        rule.priority !== ruleFilters.priority
      )
        return false;
      if (
        searchTerm &&
        !rule.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !rule.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
        return false;
      return true;
    }) || [];

  const groupedRules = filteredRules.reduce((acc, rule) => {
    const category = rule.category;
    if (!acc[category]) acc[category] = [];
    acc[category].push(rule);
    return acc;
  }, {});

  const renderActiveRules = () => (
    <div className="space-y-6">
      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="Search rules..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <select
            value={ruleFilters.status}
            onChange={(e) =>
              setRuleFilters({ ...ruleFilters, status: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Status</option>
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
          <select
            value={ruleFilters.category}
            onChange={(e) =>
              setRuleFilters({ ...ruleFilters, category: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Categories</option>
            <option value="transaction">Transaction</option>
            <option value="behavioral">Behavioral</option>
            <option value="payment">Payment</option>
            <option value="identity">Identity</option>
            <option value="geographic">Geographic</option>
          </select>
          <select
            value={ruleFilters.severity}
            onChange={(e) =>
              setRuleFilters({ ...ruleFilters, severity: e.target.value })
            }
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            onClick={() => setShowRuleModal(true)}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            New Rule
          </button>
        </div>
      </div>

      {/* Rules by Category */}
      {Object.entries(groupedRules).map(([category, rules]) => {
        const CategoryIcon = getCategoryIcon(category);
        const isExpanded = expandedCategories[category];

        return (
          <div
            key={category}
            className="bg-white rounded-lg border border-gray-200"
          >
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
              onClick={() => toggleCategory(category)}
            >
              <div className="flex items-center gap-3">
                {isExpanded ? (
                  <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronRightIcon className="w-5 h-5 text-gray-500" />
                )}
                <CategoryIcon className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900 capitalize">
                  {category} Rules
                </h3>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                  {rules.length}
                </span>
              </div>
            </div>

            {isExpanded && (
              <div className="border-t border-gray-200">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-sm font-medium text-gray-900">
                            {rule.name}
                          </h4>
                          <span
                            className={`px-2 py-1 rounded text-xs border ${getSeverityColor(
                              rule.severity
                            )}`}
                          >
                            {rule.severity}
                          </span>
                          <span className="text-xs text-gray-500">
                            ID: {rule.id}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {rule.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>Triggered: {rule.triggeredCount} times</span>
                          <span>Accuracy: {rule.accuracy}%</span>
                          <span>
                            Last triggered:{" "}
                            {rule.lastTriggered
                              ? new Date(rule.lastTriggered).toLocaleString()
                              : "Never"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => handleRuleToggle(rule.id)}
                          className={`p-2 rounded ${
                            rule.enabled
                              ? "bg-green-100 text-green-600 hover:bg-green-200"
                              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                          }`}
                        >
                          {rule.enabled ? (
                            <PlayIcon className="w-4 h-4" />
                          ) : (
                            <PauseIcon className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={() => setSelectedRule(rule)}
                          className="p-2 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-red-100 text-red-600 rounded hover:bg-red-200">
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderRuleTemplates = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Rule Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rulesData.ruleTemplates?.map((template) => (
            <div
              key={template.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
                <h4 className="font-medium text-gray-900">{template.name}</h4>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                {template.description}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-1 rounded text-xs ${getSeverityColor(
                    template.severity
                  )}`}
                >
                  {template.severity}
                </span>
                <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                  Use Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRuleAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircleIcon className="w-8 h-8 text-green-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Active Rules
              </h3>
              <p className="text-sm text-gray-600">Currently enabled</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-green-600">
            {rulesData.performanceStats?.activeRules || 0}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <BoltIcon className="w-8 h-8 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Total Triggers
              </h3>
              <p className="text-sm text-gray-600">Last 30 days</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-blue-600">
            {rulesData.performanceStats?.totalTriggers || 0}
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <ChartBarIcon className="w-8 h-8 text-purple-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Avg Accuracy
              </h3>
              <p className="text-sm text-gray-600">Detection rate</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-purple-600">
            {rulesData.performanceStats?.averageAccuracy || 0}%
          </div>
        </div>
      </div>

      {/* Rule Performance Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Rule Performance
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Rule Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Triggers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Accuracy
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  False Positives
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Last Triggered
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rulesData.rulePerformance?.map((rule) => (
                <tr key={rule.ruleId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {rule.ruleName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 capitalize">
                    {rule.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {rule.triggeredCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {rule.accuracy}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {rule.falsePositives}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(rule.lastTriggered).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRuleTesting = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Rule Testing Environment
        </h3>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <InformationCircleIcon className="w-5 h-5 text-blue-600" />
            <h4 className="font-medium text-blue-900">Testing Mode</h4>
          </div>
          <p className="text-sm text-blue-800">
            Test your rules against historical data or simulate scenarios to
            validate effectiveness before deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rulesData.testResults?.map((test) => (
            <div
              key={test.id}
              className="border border-gray-200 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">{test.testName}</h4>
                <span
                  className={`px-2 py-1 rounded text-xs ${
                    test.status === "passed"
                      ? "bg-green-100 text-green-800"
                      : test.status === "failed"
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {test.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{test.description}</p>
              <div className="space-y-2 text-xs text-gray-500">
                <div>Data Period: {test.dataPeriod}</div>
                <div>Sample Size: {test.sampleSize}</div>
                <div>Accuracy: {test.accuracy}%</div>
                <div>
                  Executed: {new Date(test.executedAt).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRuleAudit = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Rule Audit Log
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Rule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Changes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rulesData.auditLogs?.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {log.ruleName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {log.action}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {log.userId}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {log.changes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderRuleConfiguration = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Global Rule Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Default Rule Engine Mode
            </label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="realtime">Real-time Processing</option>
              <option value="batch">Batch Processing</option>
              <option value="hybrid">Hybrid Mode</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Maximum Rules per Category
            </label>
            <input
              type="number"
              defaultValue={rulesData.globalSettings?.maxRulesPerCategory || 50}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rule Execution Timeout (seconds)
            </label>
            <input
              type="number"
              defaultValue={rulesData.globalSettings?.executionTimeout || 30}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Audit Log Retention (days)
            </label>
            <input
              type="number"
              defaultValue={rulesData.globalSettings?.auditRetention || 365}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "active-rules":
        return renderActiveRules();
      case "rule-templates":
        return renderRuleTemplates();
      case "rule-analytics":
        return renderRuleAnalytics();
      case "rule-testing":
        return renderRuleTesting();
      case "rule-audit":
        return renderRuleAudit();
      case "rule-configuration":
        return renderRuleConfiguration();
      default:
        return renderActiveRules();
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Risk Rules Management
            </h1>
            <p className="text-gray-600 mt-1">
              Configure and manage fraud detection rules and risk assessment
              logic
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">
                {rulesData.performanceStats?.activeRules || 0}
              </div>
              <div className="text-sm text-gray-600">Active Rules</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                {rulesData.performanceStats?.averageAccuracy || 0}%
              </div>
              <div className="text-sm text-gray-600">Avg Accuracy</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`${
                    activeTab === tab.key
                      ? "border-green-500 text-green-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">{renderTabContent()}</div>
      </div>
    </div>
  );
};

export default RiskRules;
