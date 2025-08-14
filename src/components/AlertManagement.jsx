import React, { useState, useEffect } from "react";
import { alertManagementData, alertWorkflow } from "../utils/fakeData";
import {
  BellIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  UserIcon,
  MapPinIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  FunnelIcon,
  ChartBarIcon,
  UsersIcon,
  CogIcon,
  PlayIcon,
  PauseIcon,
  FireIcon,
  ShieldCheckIcon,
  BanknotesIcon,
  UserGroupIcon,
  IdentificationIcon,
  AdjustmentsHorizontalIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  InboxIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const AlertManagement = () => {
  const [activeTab, setActiveTab] = useState("active-alerts");
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("triggeredAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const tabs = [
    { id: "active-alerts", name: "Active Alerts", icon: BellIcon },
    { id: "categories", name: "Categories", icon: FunnelIcon },
    { id: "trends", name: "Trends", icon: ChartBarIcon },
    { id: "team", name: "Team Performance", icon: UsersIcon },
    { id: "sources", name: "Alert Sources", icon: CogIcon },
    {
      id: "escalation",
      name: "Escalation Rules",
      icon: AdjustmentsHorizontalIcon,
    },
  ];

  const statusOptions = [
    "all",
    "open",
    "investigating",
    "escalated",
    "monitoring",
    "resolved",
  ];
  const severityOptions = ["all", "critical", "high", "medium", "low"];
  const categoryOptions = [
    "all",
    "transaction_anomaly",
    "account_fraud",
    "payment_fraud",
    "betting_manipulation",
    "identity_fraud",
  ];

  // Auto-refresh functionality
  useEffect(() => {
    if (autoRefresh && activeTab === "active-alerts") {
      const interval = setInterval(() => {
        console.log("Refreshing alert data...");
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, activeTab]);

  const getStatusColor = (status) => {
    const colors = {
      open: "bg-red-100 text-red-800",
      investigating: "bg-yellow-100 text-yellow-800",
      escalated: "bg-orange-100 text-orange-800",
      monitoring: "bg-blue-100 text-blue-800",
      resolved: "bg-green-100 text-green-800",
      closed: "bg-gray-100 text-gray-800",
      false_positive: "bg-purple-100 text-purple-800",
      critical: "bg-red-100 text-red-800",
      high: "bg-orange-100 text-orange-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
      urgent: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case "critical":
        return <FireIcon className="h-5 w-5 text-red-500" />;
      case "high":
        return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
      case "medium":
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500" />;
      case "low":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      default:
        return <BellIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      transaction_anomaly: <BanknotesIcon className="h-5 w-5" />,
      account_fraud: <UserIcon className="h-5 w-5" />,
      payment_fraud: <CurrencyDollarIcon className="h-5 w-5" />,
      betting_manipulation: <ChartBarIcon className="h-5 w-5" />,
      identity_fraud: <IdentificationIcon className="h-5 w-5" />,
    };
    return icons[category] || <BellIcon className="h-5 w-5" />;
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

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return formatDate(date);
  };

  // Filter and sort alerts
  const filteredAlerts = alertManagementData.activeAlerts
    .filter((alert) => {
      if (filterStatus !== "all" && alert.status !== filterStatus) return false;
      if (filterSeverity !== "all" && alert.severity !== filterSeverity)
        return false;
      if (filterCategory !== "all" && alert.category !== filterCategory)
        return false;
      if (
        searchTerm &&
        !alert.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !alert.userName.toLowerCase().includes(searchTerm.toLowerCase())
      )
        return false;
      return true;
    })
    .sort((a, b) => {
      const aVal = a[sortBy];
      const bVal = b[sortBy];
      if (sortOrder === "asc") return aVal > bVal ? 1 : -1;
      return aVal < bVal ? 1 : -1;
    });

  const updateAlertStatus = (alertId, newStatus) => {
    console.log(`Updating alert ${alertId} to status: ${newStatus}`);
    // In real app, this would make an API call
  };

  const assignAlert = (alertId, analyst) => {
    console.log(`Assigning alert ${alertId} to ${analyst}`);
    // In real app, this would make an API call
  };

  const renderActiveAlerts = () => (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === "all"
                    ? "All Statuses"
                    : status
                        .replace("_", " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                </option>
              ))}
            </select>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {severityOptions.map((severity) => (
                <option key={severity} value={severity}>
                  {severity === "all"
                    ? "All Severities"
                    : severity.charAt(0).toUpperCase() + severity.slice(1)}
                </option>
              ))}
            </select>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {category === "all"
                    ? "All Categories"
                    : category
                        .replace("_", " ")
                        .replace(/\b\w/g, (l) => l.toUpperCase())}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                autoRefresh
                  ? "bg-green-100 text-green-800 hover:bg-green-200"
                  : "bg-gray-100 text-gray-800 hover:bg-gray-200"
              }`}
            >
              {autoRefresh ? (
                <PauseIcon className="h-4 w-4 mr-1" />
              ) : (
                <PlayIcon className="h-4 w-4 mr-1" />
              )}
              {autoRefresh ? "Auto-refresh On" : "Auto-refresh Off"}
            </button>
            <div className="text-sm text-gray-600">
              {filteredAlerts.length} of{" "}
              {alertManagementData.activeAlerts.length} alerts
            </div>
          </div>
        </div>
      </div>

      {/* Alert Cards */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <div
            key={alert.id}
            className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
            style={{
              borderLeftColor:
                alert.severity === "critical"
                  ? "#EF4444"
                  : alert.severity === "high"
                  ? "#F97316"
                  : alert.severity === "medium"
                  ? "#EAB308"
                  : "#10B981",
            }}
            onClick={() => setSelectedAlert(alert)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {getCategoryIcon(alert.category)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    {getSeverityIcon(alert.severity)}
                    <h3 className="text-lg font-medium text-gray-900">
                      {alert.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {alert.description}
                  </p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <UserIcon className="h-4 w-4 mr-1" />
                      {alert.userName}
                    </span>
                    <span className="flex items-center">
                      <MapPinIcon className="h-4 w-4 mr-1" />
                      {alert.location}
                    </span>
                    <span className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      {formatTimeAgo(alert.triggeredAt)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end space-y-2">
                <div className="flex items-center space-x-2">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      alert.severity
                    )}`}
                  >
                    {alert.severity}
                  </span>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      alert.status
                    )}`}
                  >
                    {alert.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    Risk Score: {alert.riskScore}
                  </p>
                  <p className="text-sm text-red-600 font-semibold">
                    {formatCurrency(alert.estimatedLoss)}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Assigned To</p>
                <p className="text-sm font-medium text-gray-900">
                  {alert.assignedTo}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Evidence</p>
                <p className="text-sm font-medium text-gray-900">
                  {alert.evidenceCount} items
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Related Alerts</p>
                <p className="text-sm font-medium text-gray-900">
                  {alert.relatedAlerts}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Escalation Level</p>
                <p className="text-sm font-medium text-gray-900">
                  Level {alert.escalationLevel}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {alert.automaticActions.slice(0, 3).map((action, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                    >
                      {action.replace("_", " ")}
                    </span>
                  ))}
                  {alert.automaticActions.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                      +{alert.automaticActions.length - 3} more
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-500">
                  Source: {alert.source.replace("_", " ")}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-medium text-gray-900">
                  {selectedAlert.title}
                </h3>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Alert Details */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-2">
                      Alert Information
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Alert ID:</span>
                        <span className="ml-2 font-medium">
                          {selectedAlert.id}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Category:</span>
                        <span className="ml-2 font-medium">
                          {selectedAlert.category.replace("_", " ")}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Triggered:</span>
                        <span className="ml-2 font-medium">
                          {formatDate(selectedAlert.triggeredAt)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Last Updated:</span>
                        <span className="ml-2 font-medium">
                          {formatDate(selectedAlert.lastUpdated)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">User ID:</span>
                        <span className="ml-2 font-medium">
                          {selectedAlert.userId}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Source:</span>
                        <span className="ml-2 font-medium">
                          {selectedAlert.source.replace("_", " ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-2">
                      Description
                    </h4>
                    <p className="text-gray-600">{selectedAlert.description}</p>
                  </div>

                  <div>
                    <h4 className="text-md font-medium text-gray-900 mb-2">
                      Automatic Actions Taken
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedAlert.automaticActions.map((action, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                        >
                          {action.replace("_", " ")}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Panel */}
                <div className="space-y-4">
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Quick Actions
                    </h4>
                    <div className="space-y-2">
                      <button
                        onClick={() =>
                          updateAlertStatus(selectedAlert.id, "investigating")
                        }
                        className="w-full px-3 py-2 bg-yellow-600 text-white rounded-md text-sm hover:bg-yellow-700"
                      >
                        Start Investigation
                      </button>
                      <button
                        onClick={() =>
                          updateAlertStatus(selectedAlert.id, "escalated")
                        }
                        className="w-full px-3 py-2 bg-orange-600 text-white rounded-md text-sm hover:bg-orange-700"
                      >
                        Escalate Alert
                      </button>
                      <button
                        onClick={() =>
                          updateAlertStatus(selectedAlert.id, "false_positive")
                        }
                        className="w-full px-3 py-2 bg-purple-600 text-white rounded-md text-sm hover:bg-purple-700"
                      >
                        Mark False Positive
                      </button>
                      <button
                        onClick={() =>
                          updateAlertStatus(selectedAlert.id, "resolved")
                        }
                        className="w-full px-3 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
                      >
                        Resolve Alert
                      </button>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Assignment
                    </h4>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">
                        Currently assigned to:
                      </p>
                      <p className="font-medium">{selectedAlert.assignedTo}</p>
                      <select
                        onChange={(e) =>
                          assignAlert(selectedAlert.id, e.target.value)
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
                      >
                        <option value="">Reassign to...</option>
                        {alertManagementData.teamPerformance.map((member) => (
                          <option key={member.analyst} value={member.analyst}>
                            {member.analyst} ({member.currentWorkload} alerts)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="bg-red-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-2">
                      Risk Assessment
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Risk Score:</span>
                        <span className="font-bold text-red-600">
                          {selectedAlert.riskScore}/100
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Estimated Loss:</span>
                        <span className="font-bold text-red-600">
                          {formatCurrency(selectedAlert.estimatedLoss)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Response Time:</span>
                        <span className="font-medium">
                          {Math.floor(selectedAlert.timeToRespond / 60)}m{" "}
                          {selectedAlert.timeToRespond % 60}s
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCategories = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {alertManagementData.alertCategories.map((category, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-gray-100 rounded-lg mr-3">
                  {getCategoryIcon(category.category)}
                </div>
                <h3 className="text-lg font-medium text-gray-900">
                  {category.name}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Total Alerts</p>
                <p className="text-2xl font-bold text-gray-900">
                  {category.total}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Open</p>
                <p className="text-2xl font-bold text-red-600">
                  {category.open}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Investigating</p>
                <p className="text-lg font-semibold text-yellow-600">
                  {category.investigating}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg Resolution</p>
                <p className="text-lg font-semibold text-green-600">
                  {category.avgResolutionTime}min
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm font-medium text-gray-900 mb-2">
                Severity Breakdown
              </p>
              <div className="space-y-1">
                {Object.entries(category.severityBreakdown).map(
                  ([severity, count]) =>
                    count > 0 && (
                      <div
                        key={severity}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="flex items-center">
                          {getSeverityIcon(severity)}
                          <span className="ml-1 capitalize">{severity}</span>
                        </span>
                        <span className="font-medium">{count}</span>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrends = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Alert Trends (Last 7 Days)
        </h3>
        <div className="space-y-4">
          {alertManagementData.alertTrends.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <span className="text-sm font-medium text-gray-900">
                {day.date}
              </span>
              <div className="flex space-x-6 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
                  <span>Total: {day.total}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <span>Critical: {day.critical}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                  <span>High: {day.high}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  <span>Medium: {day.medium}</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span>Resolved: {day.resolved}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTeam = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {alertManagementData.teamPerformance.map((member, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="p-2 bg-blue-100 rounded-full mr-3">
                  <UserIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {member.analyst}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {member.specialization.replace("_", " ")}
                  </p>
                </div>
              </div>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                  member.status
                )}`}
              >
                {member.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Assigned</p>
                <p className="text-lg font-semibold text-gray-900">
                  {member.assignedAlerts}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Resolved</p>
                <p className="text-lg font-semibold text-green-600">
                  {member.resolvedAlerts}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg Resolution</p>
                <p className="text-lg font-semibold text-blue-600">
                  {member.avgResolutionTime}min
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Accuracy</p>
                <p className="text-lg font-semibold text-green-600">
                  {member.accuracy}%
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Current Workload</span>
                <span className="text-sm font-medium text-gray-900">
                  {member.currentWorkload} alerts
                </span>
              </div>
              <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width: `${Math.min(member.currentWorkload * 10, 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSources = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {alertManagementData.alertSources.map((source, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {source.name}
              </h3>
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                  source.status
                )}`}
              >
                {source.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Alerts Generated</p>
                <p className="text-lg font-semibold text-gray-900">
                  {source.alertsGenerated}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Accuracy</p>
                <p className="text-lg font-semibold text-green-600">
                  {source.accuracy}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">False Positive Rate</p>
                <p className="text-lg font-semibold text-orange-600">
                  {source.falsePositiveRate}%
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg Response Time</p>
                <p className="text-lg font-semibold text-blue-600">
                  {source.avgResponseTime}s
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Last Update</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(source.lastUpdate)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEscalation = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {alertManagementData.escalationRules.map((rule, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">
                  {rule.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{rule.description}</p>
              </div>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">Trigger Condition</p>
                <p className="text-sm font-medium text-gray-900">
                  {rule.triggerCondition}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Action</p>
                <p className="text-sm font-medium text-gray-900">
                  {rule.action.replace("_", " ")}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Triggered Count</p>
                <p className="text-sm font-medium text-gray-900">
                  {rule.triggeredCount}
                </p>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Last Triggered</span>
                <span className="text-sm font-medium text-gray-900">
                  {formatDate(rule.lastTriggered)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "active-alerts":
        return renderActiveAlerts();
      case "categories":
        return renderCategories();
      case "trends":
        return renderTrends();
      case "team":
        return renderTeam();
      case "sources":
        return renderSources();
      case "escalation":
        return renderEscalation();
      default:
        return renderActiveAlerts();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Alert Management
            </h1>
            <p className="mt-2 text-gray-600">
              Monitor, manage, and respond to fraud detection alerts
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <InboxIcon className="h-5 w-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-600">
                {filteredAlerts.length} active alerts
              </span>
            </div>
            {autoRefresh && (
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm text-green-600">Live</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <FireIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Critical Alerts
              </p>
              <p className="text-2xl font-bold text-red-600">
                {
                  alertManagementData.activeAlerts.filter(
                    (a) => a.severity === "critical"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-full">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Pending Response
              </p>
              <p className="text-2xl font-bold text-yellow-600">
                {
                  alertManagementData.activeAlerts.filter(
                    (a) => a.status === "open"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <EyeIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Under Investigation
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {
                  alertManagementData.activeAlerts.filter(
                    (a) => a.status === "investigating"
                  ).length
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Avg Resolution Time
              </p>
              <p className="text-2xl font-bold text-green-600">47min</p>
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

export default AlertManagement;
