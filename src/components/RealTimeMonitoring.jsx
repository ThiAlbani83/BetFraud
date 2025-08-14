import React, { useState, useEffect, useMemo } from "react";
import {
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  EyeIcon,
  XMarkIcon,
  UserIcon,
  CurrencyDollarIcon,
  MapPinIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  SignalIcon,
  ChartBarIcon,
  BoltIcon,
  ShieldCheckIcon,
  ExclamationCircleIcon,
  PlayIcon,
  PauseIcon,
  CogIcon,
  FireIcon,
  UserGroupIcon,
  GlobeAltIcon,
  CreditCardIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/outline";
import {
  realTimeAlerts,
  liveTransactions,
  activeSessions,
  systemMetrics,
  fraudRulesStatus,
  realTimeStats,
  geographicActivity,
  agentPerformance,
} from "../utils/fakeData";

const RealTimeMonitoring = () => {
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [selectedTab, setSelectedTab] = useState("alerts");
  const [alertFilter, setAlertFilter] = useState("all");
  const [isLiveMode, setIsLiveMode] = useState(true);
  const [refreshInterval, setRefreshInterval] = useState(5000);

  // Simulate real-time updates
  useEffect(() => {
    if (!isLiveMode) return;

    const interval = setInterval(() => {
      // Update timestamps and add some randomness to simulate live data
      console.log("Real-time update...");
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [isLiveMode, refreshInterval]);

  const filteredAlerts = useMemo(() => {
    return realTimeAlerts.filter((alert) => {
      if (alertFilter === "all") return true;
      if (alertFilter === "active") return alert.status === "active";
      if (alertFilter === "critical") return alert.severity === "critical";
      if (alertFilter === "requires_action") return alert.requiresAction;
      return true;
    });
  }, [alertFilter]);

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

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-red-100 text-red-800";
      case "investigating":
        return "bg-yellow-100 text-yellow-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      case "monitoring":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getRiskLevelColor = (level) => {
    switch (level) {
      case "critical":
        return "text-red-600";
      case "high":
        return "text-orange-600";
      case "medium":
        return "text-yellow-600";
      case "low":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  const formatTime = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(date));
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Real-time Monitoring
            </h1>
            <p className="text-gray-600">
              Live fraud detection and system monitoring dashboard
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div
                className={`w-3 h-3 rounded-full ${
                  isLiveMode ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span
                className={`text-sm font-medium ${
                  isLiveMode ? "text-green-600" : "text-red-600"
                }`}
              >
                {isLiveMode ? "Live" : "Paused"}
              </span>
            </div>
            <button
              onClick={() => setIsLiveMode(!isLiveMode)}
              className={`px-4 py-2 rounded-lg font-medium ${
                isLiveMode
                  ? "bg-red-100 text-red-700 hover:bg-red-200"
                  : "bg-green-100 text-green-700 hover:bg-green-200"
              }`}
            >
              {isLiveMode ? (
                <>
                  <PauseIcon className="w-4 h-4 inline mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <PlayIcon className="w-4 h-4 inline mr-2" />
                  Resume
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Real-time Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">
                {realTimeStats.activeUsers.toLocaleString()}
              </p>
            </div>
            <UserGroupIcon className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Transactions</p>
              <p className="text-2xl font-bold text-gray-900">
                {realTimeStats.totalTransactions.toLocaleString()}
              </p>
            </div>
            <CreditCardIcon className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-red-600">
                {realTimeStats.activeAlerts}
              </p>
            </div>
            <ExclamationTriangleIcon className="w-8 h-8 text-red-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Flagged Transactions</p>
              <p className="text-2xl font-bold text-orange-600">
                {realTimeStats.flaggedTransactions}
              </p>
            </div>
            <ExclamationCircleIcon className="w-8 h-8 text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">System Load</p>
              <p className="text-2xl font-bold text-purple-600">
                {realTimeStats.systemLoad}%
              </p>
            </div>
            <ChartBarIcon className="w-8 h-8 text-purple-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Avg Risk Score</p>
              <p className="text-2xl font-bold text-yellow-600">
                {realTimeStats.avgRiskScore}
              </p>
            </div>
            <ShieldCheckIcon className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              {
                id: "alerts",
                name: "Active Alerts",
                icon: ExclamationTriangleIcon,
                count: realTimeStats.activeAlerts,
              },
              {
                id: "transactions",
                name: "Live Transactions",
                icon: CreditCardIcon,
                count: null,
              },
              {
                id: "sessions",
                name: "Active Sessions",
                icon: UserIcon,
                count: activeSessions.length,
              },
              { id: "rules", name: "Rule Engine", icon: CogIcon, count: null },
              {
                id: "agents",
                name: "Agent Status",
                icon: UserGroupIcon,
                count: agentPerformance.filter((a) => a.status === "online")
                  .length,
              },
              {
                id: "geography",
                name: "Geography",
                icon: GlobeAltIcon,
                count: null,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  selectedTab === tab.id
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
                {tab.count !== null && (
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      selectedTab === tab.id
                        ? "bg-indigo-100 text-indigo-800"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Active Alerts Tab */}
          {selectedTab === "alerts" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Active Fraud Alerts</h3>
                <div className="flex items-center space-x-4">
                  <select
                    value={alertFilter}
                    onChange={(e) => setAlertFilter(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="all">All Alerts</option>
                    <option value="active">Active Only</option>
                    <option value="critical">Critical Only</option>
                    <option value="requires_action">Requires Action</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                      alert.severity === "critical"
                        ? "border-red-200 bg-red-50"
                        : alert.severity === "high"
                        ? "border-orange-200 bg-orange-50"
                        : "border-gray-200 bg-white"
                    }`}
                    onClick={() => setSelectedAlert(alert)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
                              alert.severity
                            )}`}
                          >
                            {alert.severity.toUpperCase()}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              alert.status
                            )}`}
                          >
                            {alert.status}
                          </span>
                          {alert.requiresAction && (
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                              ACTION REQUIRED
                            </span>
                          )}
                        </div>
                        <h4 className="font-semibold text-gray-900 mb-1">
                          {alert.description}
                        </h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span className="flex items-center space-x-1">
                            <UserIcon className="w-4 h-4" />
                            <span>{alert.userId}</span>
                          </span>
                          {alert.amount && (
                            <span className="flex items-center space-x-1">
                              <CurrencyDollarIcon className="w-4 h-4" />
                              <span>{formatCurrency(alert.amount)}</span>
                            </span>
                          )}
                          <span className="flex items-center space-x-1">
                            <MapPinIcon className="w-4 h-4" />
                            <span>{alert.location.country}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <ClockIcon className="w-4 h-4" />
                            <span>{formatTimeAgo(alert.timestamp)}</span>
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-2xl font-bold ${
                            alert.riskScore >= 90
                              ? "text-red-600"
                              : alert.riskScore >= 70
                              ? "text-orange-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {alert.riskScore}
                        </div>
                        <div className="text-xs text-gray-500">Risk Score</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Transactions Tab */}
          {selectedTab === "transactions" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">
                  Live Transaction Stream
                </h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span>Live updating</span>
                </div>
              </div>

              <div className="overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Time
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Risk
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {liveTransactions.map((tx) => (
                      <tr
                        key={tx.id}
                        className={
                          tx.flagged ? "bg-red-50" : "hover:bg-gray-50"
                        }
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatTime(tx.timestamp)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {tx.userId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-1 rounded text-xs font-medium ${
                              tx.type === "deposit"
                                ? "bg-green-100 text-green-800"
                                : tx.type === "withdrawal"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-purple-100 text-purple-800"
                            }`}
                          >
                            {tx.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatCurrency(tx.amount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {tx.location.country}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`text-sm font-medium ${getRiskLevelColor(
                              tx.riskScore >= 70
                                ? "high"
                                : tx.riskScore >= 40
                                ? "medium"
                                : "low"
                            )}`}
                          >
                            {tx.riskScore}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                tx.status === "completed"
                                  ? "bg-green-100 text-green-800"
                                  : tx.status === "processing"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {tx.status}
                            </span>
                            {tx.flagged && (
                              <ExclamationTriangleIcon className="w-4 h-4 text-red-500" />
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Active Sessions Tab */}
          {selectedTab === "sessions" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Active User Sessions</h3>
                <div className="text-sm text-gray-600">
                  {activeSessions.length} active sessions
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeSessions.map((session) => (
                  <div
                    key={session.id}
                    className={`border rounded-lg p-4 ${
                      session.status === "flagged"
                        ? "border-red-200 bg-red-50"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                          <UserIcon className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {session.userId}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {session.device}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${getRiskLevelColor(
                          session.riskLevel
                        )} bg-opacity-10`}
                      >
                        {session.riskLevel}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Location</p>
                        <p className="font-medium">
                          {session.location.country}, {session.location.city}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Session Duration</p>
                        <p className="font-medium">
                          {Math.floor(
                            (new Date() - new Date(session.startTime)) / 60000
                          )}
                          m
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Total Bets</p>
                        <p className="font-medium">{session.totalBets}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Volume</p>
                        <p className="font-medium">
                          {formatCurrency(session.totalAmount)}
                        </p>
                      </div>
                    </div>

                    {session.flagReason && (
                      <div className="mt-3 p-2 bg-red-100 rounded text-sm text-red-800">
                        <ExclamationTriangleIcon className="w-4 h-4 inline mr-1" />
                        {session.flagReason}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rules Engine Tab */}
          {selectedTab === "rules" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Fraud Detection Rules</h3>
                <div className="text-sm text-gray-600">
                  {fraudRulesStatus.filter((r) => r.status === "active").length}{" "}
                  of {fraudRulesStatus.length} rules active
                </div>
              </div>

              <div className="space-y-4">
                {fraudRulesStatus.map((rule) => (
                  <div key={rule.id} className="border rounded-lg p-4 bg-white">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            rule.status === "active"
                              ? "bg-green-500"
                              : rule.status === "maintenance"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                        />
                        <h4 className="font-semibold text-gray-900">
                          {rule.name}
                        </h4>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600">
                          {rule.category}
                        </span>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                          rule.severity
                        )}`}
                      >
                        {rule.severity}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Triggered Today</p>
                        <p className="font-semibold text-lg">
                          {rule.triggeredCount}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Accuracy</p>
                        <p className="font-semibold text-lg text-green-600">
                          {rule.accuracy}%
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Threshold</p>
                        <p className="font-semibold">{rule.threshold}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Last Triggered</p>
                        <p className="font-semibold">
                          {formatTimeAgo(rule.lastTriggered)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Agent Status Tab */}
          {selectedTab === "agents" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">
                  Fraud Detection Agents
                </h3>
                <div className="text-sm text-gray-600">
                  {agentPerformance.filter((a) => a.status === "online").length}{" "}
                  agents online
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agentPerformance.map((agent) => (
                  <div
                    key={agent.id}
                    className="border rounded-lg p-4 bg-white"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <UserIcon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {agent.name}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <div
                              className={`w-2 h-2 rounded-full ${
                                agent.status === "online"
                                  ? "bg-green-500"
                                  : "bg-gray-400"
                              }`}
                            />
                            <span className="text-sm text-gray-600">
                              {agent.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          agent.workload === "high"
                            ? "bg-red-100 text-red-800"
                            : agent.workload === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {agent.workload}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Active Alerts</span>
                        <span className="font-medium">
                          {agent.activeAlerts}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Resolved Today</span>
                        <span className="font-medium">
                          {agent.resolvedToday}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Response</span>
                        <span className="font-medium">
                          {agent.avgResponseTime}m
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Accuracy</span>
                        <span className="font-medium text-green-600">
                          {agent.accuracy}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Geography Tab */}
          {selectedTab === "geography" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Geographic Activity</h3>
                <div className="text-sm text-gray-600">
                  Global fraud monitoring
                </div>
              </div>

              <div className="space-y-4">
                {geographicActivity.map((location, index) => (
                  <div key={index} className="border rounded-lg p-4 bg-white">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <GlobeAltIcon className="w-8 h-8 text-blue-500" />
                        <div>
                          <h4 className="font-semibold text-gray-900">
                            {location.country}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {location.region}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          location.riskLevel === "critical"
                            ? "bg-red-100 text-red-800"
                            : location.riskLevel === "high"
                            ? "bg-orange-100 text-orange-800"
                            : location.riskLevel === "medium"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {location.riskLevel} risk
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Active Users</p>
                        <p className="font-semibold text-lg">
                          {location.activeUsers.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Transactions</p>
                        <p className="font-semibold text-lg">
                          {location.transactions.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Volume</p>
                        <p className="font-semibold text-lg">
                          {formatCurrency(location.volume)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Flagged</p>
                        <p className="font-semibold text-lg text-red-600">
                          {location.flaggedCount}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Alert Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Alert Details</h3>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium border ${getSeverityColor(
                      selectedAlert.severity
                    )}`}
                  >
                    {selectedAlert.severity.toUpperCase()}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      selectedAlert.status
                    )}`}
                  >
                    {selectedAlert.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {selectedAlert.description}
                  </h4>
                  <p className="text-gray-600">
                    {selectedAlert.type.replace(/_/g, " ")}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">User ID</p>
                    <p className="font-medium">{selectedAlert.userId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Risk Score</p>
                    <p className="font-medium text-red-600">
                      {selectedAlert.riskScore}/100
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium">
                      {selectedAlert.location.country},{" "}
                      {selectedAlert.location.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">IP Address</p>
                    <p className="font-medium">{selectedAlert.location.ip}</p>
                  </div>
                  {selectedAlert.amount && (
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-medium">
                        {formatCurrency(selectedAlert.amount)}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-600">Timestamp</p>
                    <p className="font-medium">
                      {new Date(selectedAlert.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Triggered Rules</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedAlert.triggeredRules.map((rule, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-red-100 text-red-800 rounded text-sm"
                      >
                        {rule.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">
                    Automatic Actions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedAlert.automaticActions.map((action, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
                      >
                        {action.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedAlert.resolution && (
                  <div className="p-3 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Resolution</p>
                    <p className="font-medium text-green-800">
                      {selectedAlert.resolution}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Resolved by {selectedAlert.resolvedBy} at{" "}
                      {new Date(selectedAlert.resolvedAt).toLocaleString()}
                    </p>
                  </div>
                )}

                {selectedAlert.requiresAction &&
                  selectedAlert.status === "active" && (
                    <div className="flex space-x-3 pt-4 border-t">
                      <button className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                        Block User
                      </button>
                      <button className="flex-1 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700">
                        Investigate
                      </button>
                      <button className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                        Mark Safe
                      </button>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RealTimeMonitoring;
