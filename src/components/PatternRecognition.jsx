import React, { useState, useEffect } from "react";
import { patternRecognitionData, mlTrainingData } from "../utils/fakeData";
import {
  MagnifyingGlassIcon,
  CpuChipIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  PlayIcon,
  PauseIcon,
  EyeIcon,
  AdjustmentsHorizontalIcon,
  BoltIcon,
  GlobeAltIcon,
  UserGroupIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  BeakerIcon,
  SparklesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BellIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

const PatternRecognition = () => {
  const [activeTab, setActiveTab] = useState("live-detection");
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [selectedPattern, setSelectedPattern] = useState(null);
  const [selectedRule, setSelectedRule] = useState(null);
  const [filterSeverity, setFilterSeverity] = useState("all");

  const tabs = [
    { id: "live-detection", name: "Live Detection", icon: BoltIcon },
    { id: "pattern-models", name: "AI Models", icon: CpuChipIcon },
    { id: "categories", name: "Pattern Categories", icon: ChartBarIcon },
    {
      id: "rules-engine",
      name: "Rules Engine",
      icon: AdjustmentsHorizontalIcon,
    },
    { id: "network-analysis", name: "Network Analysis", icon: UserGroupIcon },
    { id: "predictions", name: "Predictions", icon: SparklesIcon },
  ];

  const severityLevels = ["all", "critical", "high", "medium", "low"];

  // Auto-refresh live data
  useEffect(() => {
    if (isLiveMode && activeTab === "live-detection") {
      const interval = setInterval(() => {
        // Simulate real-time updates
        console.log("Refreshing live pattern data...");
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isLiveMode, activeTab]);

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-red-100 text-red-800",
      investigating: "bg-yellow-100 text-yellow-800",
      monitoring: "bg-blue-100 text-blue-800",
      confirmed: "bg-orange-100 text-orange-800",
      resolved: "bg-green-100 text-green-800",
      critical: "bg-red-100 text-red-800",
      high: "bg-orange-100 text-orange-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "critical":
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case "high":
        return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
      case "medium":
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      case "low":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      default:
        return <CheckCircleIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      registration_anomaly: <UserGroupIcon className="h-5 w-5" />,
      betting_collusion: <ChartBarIcon className="h-5 w-5" />,
      payment_fraud: <CreditCardIcon className="h-5 w-5" />,
      arbitrage_abuse: <GlobeAltIcon className="h-5 w-5" />,
      identity_fraud: <ShieldCheckIcon className="h-5 w-5" />,
    };
    return icons[type] || <MagnifyingGlassIcon className="h-5 w-5" />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  const filteredPatterns =
    filterSeverity === "all"
      ? patternRecognitionData.detectedPatterns
      : patternRecognitionData.detectedPatterns.filter(
          (p) => p.severity === filterSeverity
        );

  const renderLiveDetection = () => (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsLiveMode(!isLiveMode)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium ${
                isLiveMode
                  ? "bg-green-100 text-green-800 hover:bg-green-200"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              {isLiveMode ? (
                <PauseIcon className="h-4 w-4 mr-2" />
              ) : (
                <PlayIcon className="h-4 w-4 mr-2" />
              )}
              {isLiveMode ? "Live Mode" : "Paused"}
            </button>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {severityLevels.map((level) => (
                <option key={level} value={level}>
                  {level === "all"
                    ? "All Severities"
                    : `${
                        level.charAt(0).toUpperCase() + level.slice(1)
                      } Severity`}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-600">
              Last update: {formatDate(new Date())}
            </div>
            {isLiveMode && (
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm text-green-600">Live</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Pattern Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPatterns.map((pattern) => (
          <div
            key={pattern.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedPattern(pattern)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded-lg mr-3">
                  {getTypeIcon(pattern.type)}
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {pattern.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Detected {formatDate(pattern.detectedAt)}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {getSeverityIcon(pattern.severity)}
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    pattern.severity
                  )}`}
                >
                  {pattern.severity}
                </span>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{pattern.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Confidence</p>
                <div className="flex items-center">
                  <p className="text-lg font-semibold text-gray-900">
                    {pattern.confidence}%
                  </p>
                  <div className="ml-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${pattern.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Affected Users</p>
                <p className="text-lg font-semibold text-gray-900">
                  {pattern.affectedUsers}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Time Window</p>
                <p className="text-lg font-semibold text-gray-900">
                  {pattern.timeWindow}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Estimated Risk</p>
                <p className="text-lg font-semibold text-red-600">
                  {formatCurrency(pattern.estimatedRisk)}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    pattern.status
                  )}`}
                >
                  {pattern.status}
                </span>
                <span className="text-sm text-gray-500">{pattern.region}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pattern Details Modal */}
      {selectedPattern && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-2/3 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedPattern.name}
                </h3>
                <button
                  onClick={() => setSelectedPattern(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      Risk Level
                    </p>
                    <p className="text-2xl font-bold text-red-600">
                      {selectedPattern.severity.toUpperCase()}
                    </p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      Confidence
                    </p>
                    <p className="text-2xl font-bold text-blue-600">
                      {selectedPattern.confidence}%
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">Status</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {selectedPattern.status}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Risk Factors
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPattern.riskFactors.map((factor, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full"
                      >
                        {factor.replace("_", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Automatic Actions Taken
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPattern.automaticActions.map((action, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                      >
                        {action.replace("_", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Export Details
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                    Investigate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderPatternModels = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {patternRecognitionData.patternModels.map((model, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {model.name}
              </h3>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                  model.status
                )}`}
              >
                {model.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-4">{model.description}</p>

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Accuracy</span>
                <span className="text-sm font-medium text-gray-900">
                  {model.accuracy}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Patterns Detected</span>
                <span className="text-sm font-medium text-gray-900">
                  {model.detectedPatterns.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">False Positives</span>
                <span className="text-sm font-medium text-orange-600">
                  {model.falsePositives}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Training Data</span>
                <span className="text-sm font-medium text-gray-900">
                  {model.trainingData.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Last Updated</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(model.lastUpdated)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ML Training Statistics */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Machine Learning Training Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Total Samples</p>
            <p className="text-2xl font-bold text-blue-600">
              {mlTrainingData.datasetStats.totalSamples.toLocaleString()}
            </p>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <p className="text-sm text-gray-600">Fraudulent</p>
            <p className="text-2xl font-bold text-red-600">
              {mlTrainingData.datasetStats.fraudulentSamples.toLocaleString()}
            </p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">Legitimate</p>
            <p className="text-2xl font-bold text-green-600">
              {mlTrainingData.datasetStats.legitimateSamples.toLocaleString()}
            </p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">Features</p>
            <p className="text-2xl font-bold text-purple-600">
              {mlTrainingData.datasetStats.features}
            </p>
          </div>
        </div>

        {/* Feature Importance */}
        <div>
          <h4 className="text-md font-medium text-gray-900 mb-3">
            Top Feature Importance
          </h4>
          <div className="space-y-3">
            {mlTrainingData.featureImportance
              .slice(0, 5)
              .map((feature, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-900">
                        {feature.feature.replace("_", " ")}
                      </span>
                      <span className="text-sm text-gray-500">
                        {(feature.importance * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${feature.importance * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <span className="ml-4 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    {feature.category}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {patternRecognitionData.patternCategories.map((category, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {category.category}
              </h3>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                  category.riskLevel
                )}`}
              >
                {category.riskLevel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Total Patterns</p>
                <p className="text-2xl font-bold text-gray-900">
                  {category.total}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Active</p>
                <p className="text-2xl font-bold text-red-600">
                  {category.active}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg Confidence</p>
                <p className="text-lg font-semibold text-blue-600">
                  {category.avgConfidence}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Detection Rate</p>
                <p className="text-lg font-semibold text-green-600">
                  {category.detectionRate}%
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-900 mb-2">
                Top Patterns
              </p>
              <div className="flex flex-wrap gap-1">
                {category.topPatterns.map((pattern, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                  >
                    {pattern.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pattern Evolution Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Pattern Evolution Over Time
        </h3>
        <div className="space-y-4">
          {patternRecognitionData.patternEvolution.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <span className="text-sm font-medium text-gray-900">
                {day.date}
              </span>
              <div className="flex space-x-6 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                  <span>New: {day.newPatterns}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span>Evolved: {day.evolvedPatterns}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span>Resolved: {day.resolvedPatterns}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRulesEngine = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {patternRecognitionData.patternRules.map((rule) => (
          <div
            key={rule.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  {rule.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{rule.description}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    rule.priority
                  )}`}
                >
                  {rule.priority}
                </span>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    rule.enabled
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {rule.enabled ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Matches</p>
                <p className="text-lg font-semibold text-gray-900">
                  {rule.matches}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Accuracy</p>
                <p className="text-lg font-semibold text-green-600">
                  {rule.accuracy}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Sensitivity</p>
                <p className="text-lg font-semibold text-blue-600">
                  {rule.sensitivity}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Last Triggered</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatDate(rule.lastTriggered)}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <button
                onClick={() => setSelectedRule(rule)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Rule Details Modal */}
      {selectedRule && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-2/3 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedRule.name}
                </h3>
                <button
                  onClick={() => setSelectedRule(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Conditions
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                    {selectedRule.conditions.map((condition, index) => (
                      <li key={index}>{condition}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Actions
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedRule.actions.map((action, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                      >
                        {action.replace("_", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Edit Rule
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                    Test Rule
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderNetworkAnalysis = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Connection Network
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">
              Network Nodes
            </h4>
            <div className="space-y-2">
              {patternRecognitionData.patternNetwork.nodes.map(
                (node, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-3 h-3 rounded-full mr-3 ${
                          node.risk === "critical"
                            ? "bg-red-500"
                            : node.risk === "high"
                            ? "bg-orange-500"
                            : node.risk === "medium"
                            ? "bg-yellow-500"
                            : "bg-green-500"
                        }`}
                      ></div>
                      <span className="text-sm font-medium text-gray-900">
                        {node.id}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">{node.type}</span>
                      <span className="text-xs font-medium text-gray-900">
                        {node.connections} connections
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-3">
              Connection Strength
            </h4>
            <div className="space-y-2">
              {patternRecognitionData.patternNetwork.edges.map(
                (edge, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600">
                        {edge.source}
                      </span>
                      <span className="mx-2 text-gray-400">→</span>
                      <span className="text-sm text-gray-600">
                        {edge.target}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">
                        {edge.type.replace("_", " ")}
                      </span>
                      <span className="text-xs font-medium text-gray-900">
                        {(edge.strength * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPredictions = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {patternRecognitionData.predictivePatterns.map((prediction, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  {prediction.pattern}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {prediction.prediction}
                </p>
              </div>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <SparklesIcon className="h-5 w-5 text-yellow-600" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Confidence</p>
                <div className="flex items-center">
                  <p className="text-lg font-semibold text-gray-900">
                    {prediction.confidence}%
                  </p>
                  <div className="ml-2 flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-600 h-2 rounded-full"
                        style={{ width: `${prediction.confidence}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Historical Accuracy</p>
                <p className="text-lg font-semibold text-green-600">
                  {prediction.historicalAccuracy}%
                </p>
              </div>
            </div>

            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1">Timeframe</p>
              <span className="inline-flex px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded">
                {prediction.timeframe}
              </span>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-900 mb-2">
                Recommended Actions
              </p>
              <div className="flex flex-wrap gap-1">
                {prediction.recommendedActions.map((action, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded"
                  >
                    {action.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "live-detection":
        return renderLiveDetection();
      case "pattern-models":
        return renderPatternModels();
      case "categories":
        return renderCategories();
      case "rules-engine":
        return renderRulesEngine();
      case "network-analysis":
        return renderNetworkAnalysis();
      case "predictions":
        return renderPredictions();
      default:
        return renderLiveDetection();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Pattern Recognition
            </h1>
            <p className="mt-2 text-gray-600">
              AI-powered fraud pattern detection and analysis
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <BellIcon className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-600">
                {filteredPatterns.length} active patterns
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
};

export default PatternRecognition;
