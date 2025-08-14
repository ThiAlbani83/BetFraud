import React, { useState, useEffect } from "react";
import {
  fraudAnalysisData,
  mlModelPerformance,
  investigationCases,
  preventionEffectiveness,
} from "../utils/fakeData";
import {
  ChartBarIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  CpuChipIcon,
  DocumentMagnifyingGlassIcon,
  MapPinIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  MinusIcon,
  AdjustmentsHorizontalIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

const FraudAnalysis = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedDateRange, setSelectedDateRange] = useState("7d");
  const [selectedPattern, setSelectedPattern] = useState(null);
  const [selectedCase, setSelectedCase] = useState(null);

  const tabs = [
    { id: "overview", name: "Overview", icon: ChartBarIcon },
    { id: "patterns", name: "Fraud Patterns", icon: FunnelIcon },
    { id: "models", name: "ML Models", icon: CpuChipIcon },
    {
      id: "investigations",
      name: "Active Cases",
      icon: DocumentMagnifyingGlassIcon,
    },
    { id: "geography", name: "Geographic Analysis", icon: MapPinIcon },
    { id: "prevention", name: "Prevention Analytics", icon: ShieldCheckIcon },
  ];

  const dateRanges = [
    { value: "1d", label: "Last 24 Hours" },
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
    { value: "90d", label: "Last 90 Days" },
  ];

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      training: "bg-yellow-100 text-yellow-800",
      investigating: "bg-blue-100 text-blue-800",
      monitoring: "bg-gray-100 text-gray-800",
      critical: "bg-red-100 text-red-800",
      high: "bg-orange-100 text-orange-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getRiskLevelIcon = (level) => {
    switch (level) {
      case "critical":
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case "high":
        return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
      case "medium":
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      case "low":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      default:
        return <MinusIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "increasing":
        return <ArrowTrendingUpIcon className="h-4 w-4 text-red-500" />;
      case "decreasing":
        return <ArrowTrendingDownIcon className="h-4 w-4 text-green-500" />;
      default:
        return <MinusIcon className="h-4 w-4 text-gray-500" />;
    }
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
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Fraud Cases
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {fraudAnalysisData.fraudTrends.reduce(
                  (sum, day) => sum + day.totalCases,
                  0
                )}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingUpIcon className="h-4 w-4 text-red-500 mr-1" />
            <span className="text-red-600">+12% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Resolved Cases
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {fraudAnalysisData.fraudTrends.reduce(
                  (sum, day) => sum + day.resolvedCases,
                  0
                )}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">+8% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(
                  fraudAnalysisData.fraudTrends.reduce(
                    (sum, day) => sum + day.amount,
                    0
                  )
                )}
              </p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <ChartBarIcon className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingDownIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">-5% vs last period</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                False Positives
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {fraudAnalysisData.fraudTrends.reduce(
                  (sum, day) => sum + day.falsePositives,
                  0
                )}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <AdjustmentsHorizontalIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-2 flex items-center text-sm">
            <ArrowTrendingDownIcon className="h-4 w-4 text-green-500 mr-1" />
            <span className="text-green-600">-15% vs last period</span>
          </div>
        </div>
      </div>

      {/* Fraud by Game Type */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Fraud Distribution by Game Type
        </h3>
        <div className="space-y-4">
          {fraudAnalysisData.fraudByGameType.map((game, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">
                    {game.gameType}
                  </span>
                  <span className="text-sm text-gray-500">
                    {game.cases} cases
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${game.percentage}%` }}
                  ></div>
                </div>
              </div>
              <div className="ml-4 text-right">
                <span className="text-sm font-medium text-gray-900">
                  {formatCurrency(game.amount)}
                </span>
                <span className="block text-xs text-gray-500">
                  {game.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Fraud Indicators */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Top Fraud Indicators
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Indicator
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Occurrences
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Impact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fraudAnalysisData.topFraudIndicators.map((indicator, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {indicator.indicator}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {indicator.occurrences}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        indicator.impact
                      )}`}
                    >
                      {indicator.impact}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getTrendIcon(indicator.trend)}
                      <span className="ml-1 text-sm text-gray-500">
                        {indicator.trend}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPatterns = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {fraudAnalysisData.fraudPatterns.map((pattern) => (
          <div
            key={pattern.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedPattern(pattern)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                {getRiskLevelIcon(pattern.riskLevel)}
                <h3 className="ml-2 text-lg font-medium text-gray-900">
                  {pattern.name}
                </h3>
              </div>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                  pattern.riskLevel
                )}`}
              >
                {pattern.riskLevel}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-4">{pattern.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Frequency</p>
                <p className="text-lg font-semibold text-gray-900">
                  {pattern.frequency}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg Amount</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(pattern.avgAmount)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Detection Rate</p>
                <p className="text-lg font-semibold text-green-600">
                  {pattern.detection_rate}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">False Positive Rate</p>
                <p className="text-lg font-semibold text-orange-600">
                  {pattern.false_positive_rate}%
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-xs text-gray-500 mb-2">Affected Markets</p>
              <div className="flex flex-wrap gap-1">
                {pattern.affectedMarkets.map((market, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                  >
                    {market.replace("_", " ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pattern Details Modal */}
      {selectedPattern && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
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

              <div className="space-y-4">
                <p className="text-gray-600">{selectedPattern.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      Total Amount
                    </p>
                    <p className="text-xl font-bold text-red-600">
                      {formatCurrency(selectedPattern.totalAmount)}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">
                      Time Pattern
                    </p>
                    <p className="text-lg text-gray-900">
                      {selectedPattern.timePattern.replace("_", " ")}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    Common Characteristics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedPattern.commonCharacteristics.map(
                      (char, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-yellow-100 text-yellow-800 text-sm rounded-full"
                        >
                          {char.replace("_", " ")}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900 mb-2">
                    Geographic Pattern
                  </p>
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                    {selectedPattern.geographicPattern.replace("_", " ")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderModels = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mlModelPerformance.models.map((model, index) => (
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

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Accuracy</p>
                <p className="text-lg font-semibold text-gray-900">
                  {model.accuracy}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Precision</p>
                <p className="text-lg font-semibold text-gray-900">
                  {model.precision}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Recall</p>
                <p className="text-lg font-semibold text-gray-900">
                  {model.recall}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">F1 Score</p>
                <p className="text-lg font-semibold text-gray-900">
                  {model.f1Score}%
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">
                  False Positive Rate
                </span>
                <span className="text-sm font-medium text-orange-600">
                  {model.falsePositiveRate}%
                </span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500">
                  Training Data Points
                </span>
                <span className="text-sm font-medium text-gray-900">
                  {model.dataPoints.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Last Trained</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(model.lastTrained)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInvestigations = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {investigationCases.map((caseItem) => (
          <div
            key={caseItem.id}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  {caseItem.title}
                </h3>
                <p className="text-sm text-gray-500">Case ID: {caseItem.id}</p>
              </div>
              <div className="flex space-x-2">
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    caseItem.priority
                  )}`}
                >
                  {caseItem.priority}
                </span>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    caseItem.status
                  )}`}
                >
                  {caseItem.status}
                </span>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{caseItem.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Estimated Loss</p>
                <p className="text-lg font-semibold text-red-600">
                  {formatCurrency(caseItem.estimatedLoss)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Affected Accounts</p>
                <p className="text-lg font-semibold text-gray-900">
                  {caseItem.affectedAccounts}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Evidence Count</p>
                <p className="text-lg font-semibold text-gray-900">
                  {caseItem.evidenceCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Assigned To</p>
                <p className="text-lg font-semibold text-gray-900">
                  {caseItem.assignedTo}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <button
                onClick={() => setSelectedCase(caseItem)}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Case Details Modal */}
      {selectedCase && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-2/3 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedCase.title}
                </h3>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Key Findings
                  </h4>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedCase.findings.map((finding, index) => (
                      <li key={index} className="text-gray-600">
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-2">
                    Next Actions
                  </h4>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedCase.nextActions.map((action, index) => (
                      <li key={index} className="text-gray-600">
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-end space-x-3">
                  <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                    Export Report
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                    Update Case
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderGeography = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Geographic Fraud Distribution
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cases
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk Level
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Main Fraud Type
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {fraudAnalysisData.geographicalFraud.map((location, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {location.country}
                      </div>
                      <div className="text-sm text-gray-500">
                        {location.region}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {location.cases}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatCurrency(location.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        location.riskLevel
                      )}`}
                    >
                      {location.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {location.mainFraudType.replace("_", " ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPrevention = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Rule Effectiveness
        </h3>
        <div className="space-y-4">
          {preventionEffectiveness.rulesEffectiveness.map((rule, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">
                    {rule.ruleName}
                  </span>
                  <span className="text-sm font-bold text-green-600">
                    {rule.effectiveness}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${rule.effectiveness}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-1 text-xs text-gray-500">
                  <span>Prevented: {rule.prevented}</span>
                  <span>Missed: {rule.missed}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Monthly Prevention Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {preventionEffectiveness.monthlyPrevention
            .slice(-4)
            .map((month, index) => (
              <div
                key={index}
                className="text-center p-4 bg-blue-50 rounded-lg"
              >
                <p className="text-sm text-gray-600">{month.month}</p>
                <p className="text-2xl font-bold text-blue-600">
                  {month.prevented}
                </p>
                <p className="text-sm text-gray-500">Cases Prevented</p>
                <p className="text-lg font-semibold text-green-600">
                  {formatCurrency(month.loss)}
                </p>
                <p className="text-xs text-gray-500">Loss Prevention</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return renderOverview();
      case "patterns":
        return renderPatterns();
      case "models":
        return renderModels();
      case "investigations":
        return renderInvestigations();
      case "geography":
        return renderGeography();
      case "prevention":
        return renderPrevention();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Fraud Analysis</h1>
            <p className="mt-2 text-gray-600">
              Advanced fraud detection analytics and pattern recognition
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              value={selectedDateRange}
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {dateRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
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

export default FraudAnalysis;
