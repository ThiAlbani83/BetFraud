import { useState } from "react";
import {
  suspendedAccounts,
  suspensionCategories,
  suspensionStats,
  suspensionAgents,
  appealProcess,
  userProfiles,
} from "../utils/fakeData";
import {
  NoSymbolIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  DocumentTextIcon,
  UserIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ShieldExclamationIcon,
  InformationCircleIcon,
  AdjustmentsHorizontalIcon,
  ArrowPathIcon,
  FlagIcon,
  ScaleIcon,
  BanknotesIcon,
  EyeIcon,
  PaperClipIcon,
  ChatBubbleLeftRightIcon,
} from "@heroicons/react/24/outline";

const SuspendedAccounts = () => {
  const [selectedSuspension, setSelectedSuspension] = useState(
    suspendedAccounts[0]
  );
  const [activeTab, setActiveTab] = useState("overview");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  // Filter suspended accounts
  const filteredSuspensions = suspendedAccounts.filter((suspension) => {
    const statusMatch =
      filterStatus === "all" || suspension.status === filterStatus;
    const categoryMatch =
      filterCategory === "all" || suspension.category === filterCategory;
    return statusMatch && categoryMatch;
  });

  // Get user data for selected suspension
  const getUserData = (userId) => {
    return userProfiles.find((user) => user.id === userId);
  };

  // Get status display
  const getStatusDisplay = (status) => {
    switch (status) {
      case "active_suspension":
        return {
          color: "text-red-700 bg-red-100",
          icon: <NoSymbolIcon className="w-5 h-5 text-red-600" />,
          text: "Active Suspension",
        };
      case "under_review":
        return {
          color: "text-yellow-700 bg-yellow-100",
          icon: <ClockIcon className="w-5 h-5 text-yellow-600" />,
          text: "Under Review",
        };
      case "resolved":
        return {
          color: "text-green-700 bg-green-100",
          icon: <CheckCircleIcon className="w-5 h-5 text-green-600" />,
          text: "Resolved",
        };
      default:
        return {
          color: "text-gray-700 bg-gray-100",
          icon: <ExclamationTriangleIcon className="w-5 h-5 text-gray-600" />,
          text: status,
        };
    }
  };

  // Get severity color
  const getSeverityColor = (severity) => {
    switch (severity) {
      case "critical":
        return "text-red-700 bg-red-100";
      case "high":
        return "text-orange-700 bg-orange-100";
      case "medium":
        return "text-yellow-700 bg-yellow-100";
      case "low":
        return "text-green-700 bg-green-100";
      default:
        return "text-gray-700 bg-gray-100";
    }
  };

  // Get appeal status display
  const getAppealStatusDisplay = (status) => {
    switch (status) {
      case "not_submitted":
        return { color: "text-gray-700 bg-gray-100", text: "Not Submitted" };
      case "pending_review":
        return {
          color: "text-yellow-700 bg-yellow-100",
          text: "Pending Review",
        };
      case "approved":
        return { color: "text-green-700 bg-green-100", text: "Approved" };
      case "denied":
        return { color: "text-red-700 bg-red-100", text: "Denied" };
      default:
        return { color: "text-gray-700 bg-gray-100", text: status };
    }
  };

  // Get suspension type display
  const getSuspensionTypeDisplay = (type) => {
    switch (type) {
      case "temporary":
        return { color: "text-blue-700 bg-blue-100", text: "Temporary" };
      case "permanent":
        return { color: "text-red-700 bg-red-100", text: "Permanent" };
      default:
        return { color: "text-gray-700 bg-gray-100", text: type };
    }
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  // Get restriction icon
  const getRestrictionIcon = (allowed) => {
    return allowed ? (
      <CheckCircleIcon className="w-5 h-5 text-green-600" />
    ) : (
      <XCircleIcon className="w-5 h-5 text-red-600" />
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header with Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <NoSymbolIcon className="w-8 h-8 text-red-600 mr-3" />
              Suspended Accounts Management
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and manage account suspensions and appeals
            </p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Suspensions</p>
                <p className="text-2xl font-bold text-gray-900">
                  {suspensionStats.totalSuspensions}
                </p>
              </div>
              <NoSymbolIcon className="w-8 h-8 text-gray-600" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">Active</p>
                <p className="text-2xl font-bold text-red-900">
                  {suspensionStats.activeSuspensions}
                </p>
              </div>
              <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Resolved</p>
                <p className="text-2xl font-bold text-green-900">
                  {suspensionStats.resolvedSuspensions}
                </p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Pending Appeals</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {suspensionStats.pendingAppeals}
                </p>
              </div>
              <ScaleIcon className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Avg Resolution</p>
                <p className="text-2xl font-bold text-blue-900">
                  {suspensionStats.averageResolutionTime}d
                </p>
              </div>
              <ClockIcon className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600">Financial Impact</p>
                <p className="text-lg font-bold text-purple-900">
                  {formatCurrency(suspensionStats.totalFinancialImpact)}
                </p>
              </div>
              <CurrencyDollarIcon className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Suspended Accounts List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Suspended Accounts
              </h3>
              <div className="space-y-3">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="all">All Status</option>
                  <option value="active_suspension">Active Suspension</option>
                  <option value="under_review">Under Review</option>
                  <option value="resolved">Resolved</option>
                </select>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  {suspensionCategories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {filteredSuspensions.map((suspension) => {
                const user = getUserData(suspension.userId);
                const statusDisplay = getStatusDisplay(suspension.status);
                return (
                  <div
                    key={suspension.id}
                    onClick={() => setSelectedSuspension(suspension)}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                      selectedSuspension.id === suspension.id
                        ? "bg-red-50 border-l-4 border-l-red-500"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-medium text-gray-900">
                        {user ? user.username : "Unknown User"}
                      </div>
                      <div
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusDisplay.color}`}
                      >
                        {statusDisplay.icon}
                        <span className="ml-1">{statusDisplay.text}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <div>ID: {suspension.suspensionId}</div>
                      <div>Reason: {suspension.reason.replace("_", " ")}</div>
                      <div>
                        Suspended: {formatDate(suspension.suspendedDate)}
                      </div>
                      <div className="flex items-center mt-1">
                        <span
                          className={`inline-flex px-2 py-1 rounded-full text-xs ${getSeverityColor(
                            suspension.severity
                          )}`}
                        >
                          {suspension.severity.toUpperCase()}
                        </span>
                        <span
                          className={`ml-2 inline-flex px-2 py-1 rounded-full text-xs ${
                            getSuspensionTypeDisplay(suspension.suspensionType)
                              .color
                          }`}
                        >
                          {
                            getSuspensionTypeDisplay(suspension.suspensionType)
                              .text
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Suspension Details */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            {/* Tabs */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  {
                    id: "overview",
                    name: "Overview",
                    icon: InformationCircleIcon,
                  },
                  { id: "details", name: "Details", icon: DocumentTextIcon },
                  {
                    id: "restrictions",
                    name: "Restrictions",
                    icon: AdjustmentsHorizontalIcon,
                  },
                  { id: "appeal", name: "Appeal", icon: ScaleIcon },
                  { id: "history", name: "History", icon: ClockIcon },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? "border-red-500 text-red-600"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <tab.icon className="w-4 h-4 mr-2" />
                    {tab.name}
                  </button>
                ))}
              </nav>
            </div>

            <div className="p-6">
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Suspension Overview
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Suspension ID
                        </label>
                        <div className="text-gray-900 font-mono">
                          {selectedSuspension.suspensionId}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          User
                        </label>
                        <div className="text-gray-900">
                          {getUserData(selectedSuspension.userId)?.username ||
                            "Unknown"}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Status
                        </label>
                        <div className="flex items-center">
                          {getStatusDisplay(selectedSuspension.status).icon}
                          <span
                            className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                              getStatusDisplay(selectedSuspension.status).color
                            }`}
                          >
                            {getStatusDisplay(selectedSuspension.status).text}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Type
                        </label>
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                            getSuspensionTypeDisplay(
                              selectedSuspension.suspensionType
                            ).color
                          }`}
                        >
                          {
                            getSuspensionTypeDisplay(
                              selectedSuspension.suspensionType
                            ).text
                          }
                        </span>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Reason
                        </label>
                        <div className="text-gray-900">
                          {selectedSuspension.reason
                            .replace("_", " ")
                            .toUpperCase()}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Severity
                        </label>
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(
                            selectedSuspension.severity
                          )}`}
                        >
                          {selectedSuspension.severity.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Suspended Date
                        </label>
                        <div className="text-gray-900 flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-1 text-gray-500" />
                          {formatDate(selectedSuspension.suspendedDate)}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Suspended By
                        </label>
                        <div className="text-gray-900">
                          {suspensionAgents.find(
                            (agent) =>
                              agent.id === selectedSuspension.suspendedBy
                          )?.name || selectedSuspension.suspendedBy}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Financial Impact */}
                  {selectedSuspension.financialImpact && (
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-3">
                        Financial Impact
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {Object.entries(selectedSuspension.financialImpact).map(
                          ([key, value]) => (
                            <div
                              key={key}
                              className="bg-gray-50 p-3 rounded-lg"
                            >
                              <div className="text-sm text-gray-600 capitalize">
                                {key.replace(/([A-Z])/g, " $1").trim()}
                              </div>
                              <div className="text-lg font-bold text-gray-900">
                                {formatCurrency(value)}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {/* Notes */}
                  {selectedSuspension.notes && (
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-3">
                        Notes
                      </h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-700">
                          {selectedSuspension.notes}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Details Tab */}
              {activeTab === "details" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Suspension Details
                  </h3>

                  {/* Evidence Files */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Evidence Files
                    </h4>
                    <div className="space-y-3">
                      {selectedSuspension.evidenceFiles.map((file, index) => (
                        <div
                          key={index}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center">
                              <PaperClipIcon className="w-5 h-5 text-gray-500 mr-2" />
                              <div>
                                <div className="font-medium text-gray-900">
                                  {file.filename}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {file.type.replace("_", " ").toUpperCase()}
                                </div>
                              </div>
                            </div>
                            <div className="text-sm text-gray-500">
                              {formatDate(file.uploadDate)}
                            </div>
                          </div>
                          <p className="text-sm text-gray-700">
                            {file.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Related Accounts */}
                  {selectedSuspension.relatedAccounts.length > 0 && (
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-3">
                        Related Accounts
                      </h4>
                      <div className="space-y-2">
                        {selectedSuspension.relatedAccounts.map((userId) => {
                          const relatedUser = getUserData(userId);
                          return (
                            <div
                              key={userId}
                              className="flex items-center bg-gray-50 p-3 rounded-lg"
                            >
                              <UserIcon className="w-5 h-5 text-gray-500 mr-3" />
                              <div>
                                <div className="font-medium text-gray-900">
                                  {relatedUser
                                    ? relatedUser.username
                                    : "Unknown User"}
                                </div>
                                <div className="text-sm text-gray-600">
                                  User ID: {userId}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Category Information
                    </h4>
                    {(() => {
                      const category = suspensionCategories.find(
                        (cat) => cat.id === selectedSuspension.category
                      );
                      return category ? (
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <div className="font-medium text-gray-900 mb-2">
                            {category.name}
                          </div>
                          <p className="text-gray-700 mb-2">
                            {category.description}
                          </p>
                          <div className="flex items-center space-x-4">
                            <span
                              className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(
                                category.severity
                              )}`}
                            >
                              {category.severity.toUpperCase()}
                            </span>
                            <span className="text-sm text-gray-600">
                              Default Duration:{" "}
                              {category.defaultDuration
                                ? `${category.defaultDuration} days`
                                : "Permanent"}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-gray-600">
                          Category information not available
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* Restrictions Tab */}
              {activeTab === "restrictions" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Account Restrictions
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(selectedSuspension.restrictions).map(
                      ([restriction, allowed]) => (
                        <div
                          key={restriction}
                          className={`p-4 rounded-lg border-2 ${
                            allowed
                              ? "border-green-200 bg-green-50"
                              : "border-red-200 bg-red-50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-900 capitalize">
                                {restriction.replace("_", " ")}
                              </div>
                              <div
                                className={`text-sm ${
                                  allowed ? "text-green-700" : "text-red-700"
                                }`}
                              >
                                {allowed ? "Allowed" : "Restricted"}
                              </div>
                            </div>
                            {getRestrictionIcon(allowed)}
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  {/* Restriction Details */}
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900">
                          Restriction Notice
                        </h4>
                        <p className="text-yellow-800 text-sm mt-1">
                          The above restrictions are active and will remain in
                          effect until the suspension is resolved or lifted. Any
                          attempt to bypass these restrictions may result in
                          permanent account closure.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Appeal Tab */}
              {activeTab === "appeal" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Appeal Information
                  </h3>

                  {/* Appeal Status */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Appeal Status
                      </label>
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                          getAppealStatusDisplay(
                            selectedSuspension.appealStatus
                          ).color
                        }`}
                      >
                        {
                          getAppealStatusDisplay(
                            selectedSuspension.appealStatus
                          ).text
                        }
                      </span>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Appeal Deadline
                      </label>
                      <div className="text-gray-900">
                        {formatDate(selectedSuspension.appealDeadline)}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Review Date
                      </label>
                      <div className="text-gray-900">
                        {formatDate(selectedSuspension.reviewDate)}
                      </div>
                    </div>
                  </div>

                  {/* Appeal Process */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Appeal Process
                    </h4>
                    <div className="space-y-4">
                      {appealProcess.map((step, index) => (
                        <div key={step.step} className="flex items-start">
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                              step.step <= 2
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {step.step}
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900">
                              {step.name}
                            </div>
                            <div className="text-sm text-gray-600">
                              {step.description}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              Timeline: {step.timeframe}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Appeal Guidelines */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <InformationCircleIcon className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-blue-900">
                          Appeal Guidelines
                        </h4>
                        <ul className="text-blue-800 text-sm mt-1 space-y-1">
                          <li>
                            • Appeals must be submitted within 30 days of
                            suspension
                          </li>
                          <li>
                            • Provide clear documentation supporting your case
                          </li>
                          <li>
                            • Response time is typically 7-14 business days
                          </li>
                          <li>
                            • Additional information may be requested during
                            review
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === "history" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Suspension History
                  </h3>

                  {/* Agent Information */}
                  {selectedSuspension.suspendedBy && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Handling Agent
                      </h4>
                      {(() => {
                        const agent = suspensionAgents.find(
                          (agent) => agent.id === selectedSuspension.suspendedBy
                        );
                        return agent ? (
                          <div className="flex items-center">
                            <UserIcon className="w-8 h-8 text-gray-600 mr-3" />
                            <div>
                              <div className="font-medium">{agent.name}</div>
                              <div className="text-sm text-gray-600">
                                {agent.role}
                              </div>
                              <div className="text-xs text-gray-500">
                                {agent.suspensionCount} suspensions •{" "}
                                {agent.resolutionRate}% resolution rate
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-gray-600">
                            Agent information not available
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Timeline */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">
                      Action Timeline
                    </h4>
                    <div className="space-y-4">
                      {selectedSuspension.history.map((event, index) => (
                        <div key={index} className="flex items-start">
                          <div className="flex-shrink-0 w-2 h-2 bg-red-500 rounded-full mt-2 mr-4"></div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div className="text-sm font-medium text-gray-900 capitalize">
                                {event.action.replace("_", " ")}
                              </div>
                              <div className="text-sm text-gray-500">
                                {formatDate(event.date)}
                              </div>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {event.notes}
                            </div>
                            <div className="text-xs text-gray-500 mt-1">
                              By:{" "}
                              {suspensionAgents.find(
                                (agent) => agent.id === event.agent
                              )?.name || event.agent}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuspendedAccounts;
