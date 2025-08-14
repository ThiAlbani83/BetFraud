import { useState } from "react";
import {
  kycVerifications,
  kycDocumentTypes,
  kycAgents,
  kycStats,
  kycComplianceRules,
  userProfiles,
} from "../utils/fakeData";
import {
  ShieldCheckIcon,
  DocumentTextIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  CalendarIcon,
  DocumentCheckIcon,
  IdentificationIcon,
  MapPinIcon,
  CameraIcon,
  BanknotesIcon,
  UserGroupIcon,
  ChartBarIcon,
  FlagIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

const KYCVerification = () => {
  const [selectedKYC, setSelectedKYC] = useState(kycVerifications[0]);
  const [activeTab, setActiveTab] = useState("overview");
  const [filterStatus, setFilterStatus] = useState("all");

  // Filter KYC verifications by status
  const filteredKYCs = kycVerifications.filter((kyc) => {
    if (filterStatus === "all") return true;
    return kyc.status === filterStatus;
  });

  // Get user data for selected KYC
  const getUserData = (userId) => {
    return userProfiles.find((user) => user.id === userId);
  };

  // Get status color and icon
  const getStatusDisplay = (status) => {
    switch (status) {
      case "verified":
        return {
          color: "text-green-700 bg-green-100",
          icon: <CheckCircleIcon className="w-5 h-5 text-green-600" />,
          text: "Verified",
        };
      case "pending":
        return {
          color: "text-yellow-700 bg-yellow-100",
          icon: <ClockIcon className="w-5 h-5 text-yellow-600" />,
          text: "Pending",
        };
      case "under_review":
        return {
          color: "text-blue-700 bg-blue-100",
          icon: <EyeIcon className="w-5 h-5 text-blue-600" />,
          text: "Under Review",
        };
      case "rejected":
        return {
          color: "text-red-700 bg-red-100",
          icon: <XCircleIcon className="w-5 h-5 text-red-600" />,
          text: "Rejected",
        };
      default:
        return {
          color: "text-gray-700 bg-gray-100",
          icon: <ExclamationTriangleIcon className="w-5 h-5 text-gray-600" />,
          text: status,
        };
    }
  };

  // Get risk level color
  const getRiskLevelColor = (level) => {
    switch (level) {
      case "low":
        return "text-green-700 bg-green-100";
      case "medium":
        return "text-yellow-700 bg-yellow-100";
      case "high":
        return "text-orange-700 bg-orange-100";
      case "critical":
        return "text-red-700 bg-red-100";
      default:
        return "text-gray-700 bg-gray-100";
    }
  };

  // Get document type icon
  const getDocumentIcon = (type) => {
    switch (type) {
      case "identity_document":
        return <IdentificationIcon className="w-5 h-5" />;
      case "address_proof":
        return <MapPinIcon className="w-5 h-5" />;
      case "selfie_verification":
        return <CameraIcon className="w-5 h-5" />;
      case "income_proof":
        return <BanknotesIcon className="w-5 h-5" />;
      case "bank_statement":
        return <DocumentTextIcon className="w-5 h-5" />;
      default:
        return <DocumentTextIcon className="w-5 h-5" />;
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

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header with Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <ShieldCheckIcon className="w-8 h-8 text-green-600 mr-3" />
              KYC Verification Center
            </h1>
            <p className="text-gray-600 mt-1">
              Know Your Customer verification and compliance management
            </p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">
                  {kycStats.totalApplications}
                </p>
              </div>
              <DocumentTextIcon className="w-8 h-8 text-gray-600" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Verified</p>
                <p className="text-2xl font-bold text-green-900">
                  {kycStats.verified}
                </p>
              </div>
              <CheckCircleIcon className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-900">
                  {kycStats.pending}
                </p>
              </div>
              <ClockIcon className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">Rejected</p>
                <p className="text-2xl font-bold text-red-900">
                  {kycStats.rejected}
                </p>
              </div>
              <XCircleIcon className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Approval Rate</p>
                <p className="text-2xl font-bold text-blue-900">
                  {kycStats.approvalRate.toFixed(1)}%
                </p>
              </div>
              <ChartBarIcon className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KYC Applications List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                KYC Applications
              </h3>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="verified">Verified</option>
                <option value="pending">Pending</option>
                <option value="under_review">Under Review</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div className="max-h-96 overflow-y-auto">
              {filteredKYCs.map((kyc) => {
                const user = getUserData(kyc.userId);
                const statusDisplay = getStatusDisplay(kyc.status);
                return (
                  <div
                    key={kyc.id}
                    onClick={() => setSelectedKYC(kyc)}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                      selectedKYC.id === kyc.id
                        ? "bg-green-50 border-l-4 border-l-green-500"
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
                      <div>ID: {kyc.id}</div>
                      <div>Submitted: {formatDate(kyc.submissionDate)}</div>
                      <div className="flex items-center mt-1">
                        <span
                          className={`inline-flex px-2 py-1 rounded-full text-xs ${getRiskLevelColor(
                            kyc.riskLevel
                          )}`}
                        >
                          {kyc.riskLevel.toUpperCase()}
                        </span>
                        <span className="ml-2 text-xs">
                          Score: {kyc.complianceScore}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* KYC Details */}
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
                  {
                    id: "documents",
                    name: "Documents",
                    icon: DocumentTextIcon,
                  },
                  {
                    id: "compliance",
                    name: "Compliance",
                    icon: ShieldCheckIcon,
                  },
                  { id: "history", name: "History", icon: ClockIcon },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-1 border-b-2 font-medium text-sm flex items-center ${
                      activeTab === tab.id
                        ? "border-green-500 text-green-600"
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
                      Application Overview
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Application ID
                        </label>
                        <div className="text-gray-900 font-mono">
                          {selectedKYC.id}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          User
                        </label>
                        <div className="text-gray-900">
                          {getUserData(selectedKYC.userId)?.username ||
                            "Unknown"}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Status
                        </label>
                        <div className="flex items-center">
                          {getStatusDisplay(selectedKYC.status).icon}
                          <span
                            className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                              getStatusDisplay(selectedKYC.status).color
                            }`}
                          >
                            {getStatusDisplay(selectedKYC.status).text}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Risk Level
                        </label>
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelColor(
                            selectedKYC.riskLevel
                          )}`}
                        >
                          {selectedKYC.riskLevel.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Submission Date
                        </label>
                        <div className="text-gray-900 flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-1 text-gray-500" />
                          {formatDate(selectedKYC.submissionDate)}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Verification Date
                        </label>
                        <div className="text-gray-900 flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-1 text-gray-500" />
                          {formatDate(selectedKYC.verificationDate)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Compliance Score */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Compliance Score
                    </h4>
                    <div className="flex items-center">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm text-gray-600 mb-1">
                          <span>Score</span>
                          <span>{selectedKYC.complianceScore}/100</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full ${
                              selectedKYC.complianceScore >= 80
                                ? "bg-green-500"
                                : selectedKYC.complianceScore >= 60
                                ? "bg-yellow-500"
                                : "bg-red-500"
                            }`}
                            style={{ width: `${selectedKYC.complianceScore}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Limits */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Account Limits
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-sm text-green-600">
                          Deposit Limit
                        </div>
                        <div className="text-lg font-bold text-green-900">
                          {formatCurrency(selectedKYC.depositLimit)}
                        </div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-sm text-blue-600">
                          Withdrawal Limit
                        </div>
                        <div className="text-lg font-bold text-blue-900">
                          {formatCurrency(selectedKYC.withdrawalLimit)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  {selectedKYC.notes && (
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-3">
                        Notes
                      </h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-700">{selectedKYC.notes}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Documents Tab */}
              {activeTab === "documents" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Document Verification
                  </h3>
                  <div className="space-y-4">
                    {selectedKYC.documents.map((doc, index) => {
                      const statusDisplay = getStatusDisplay(doc.status);
                      return (
                        <div
                          key={index}
                          className="border border-gray-200 rounded-lg p-4"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                              {getDocumentIcon(doc.type)}
                              <div className="ml-3">
                                <div className="font-medium text-gray-900">
                                  {doc.name}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {doc.type.replace("_", " ").toUpperCase()}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center">
                              {statusDisplay.icon}
                              <span
                                className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${statusDisplay.color}`}
                              >
                                {statusDisplay.text}
                              </span>
                            </div>
                          </div>

                          {doc.number && (
                            <div className="mb-2">
                              <span className="text-sm text-gray-600">
                                Document Number:{" "}
                              </span>
                              <span className="font-mono text-sm">
                                {doc.number}
                              </span>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">
                                Upload Date:{" "}
                              </span>
                              <span>{formatDate(doc.uploadDate)}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">
                                Verification Date:{" "}
                              </span>
                              <span>{formatDate(doc.verificationDate)}</span>
                            </div>
                          </div>

                          {doc.notes && (
                            <div className="mt-3 bg-gray-50 p-3 rounded">
                              <p className="text-sm text-gray-700">
                                {doc.notes}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Compliance Tab */}
              {activeTab === "compliance" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    AML & Compliance Checks
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div
                      className={`p-4 rounded-lg ${
                        selectedKYC.amlChecks.pep ? "bg-red-50" : "bg-green-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">PEP Check</div>
                          <div className="text-xs text-gray-600">
                            Politically Exposed Person
                          </div>
                        </div>
                        {selectedKYC.amlChecks.pep ? (
                          <XCircleIcon className="w-6 h-6 text-red-600" />
                        ) : (
                          <CheckCircleIcon className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="mt-2 text-sm">
                        Status:{" "}
                        <span
                          className={
                            selectedKYC.amlChecks.pep
                              ? "text-red-700"
                              : "text-green-700"
                          }
                        >
                          {selectedKYC.amlChecks.pep ? "FLAGGED" : "CLEAR"}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-lg ${
                        selectedKYC.amlChecks.sanctions
                          ? "bg-red-50"
                          : "bg-green-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">
                            Sanctions Check
                          </div>
                          <div className="text-xs text-gray-600">
                            International Sanctions Lists
                          </div>
                        </div>
                        {selectedKYC.amlChecks.sanctions ? (
                          <XCircleIcon className="w-6 h-6 text-red-600" />
                        ) : (
                          <CheckCircleIcon className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="mt-2 text-sm">
                        Status:{" "}
                        <span
                          className={
                            selectedKYC.amlChecks.sanctions
                              ? "text-red-700"
                              : "text-green-700"
                          }
                        >
                          {selectedKYC.amlChecks.sanctions
                            ? "MATCH FOUND"
                            : "CLEAR"}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`p-4 rounded-lg ${
                        selectedKYC.amlChecks.adverseMedia
                          ? "bg-red-50"
                          : "bg-green-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm font-medium">
                            Adverse Media
                          </div>
                          <div className="text-xs text-gray-600">
                            Negative News Coverage
                          </div>
                        </div>
                        {selectedKYC.amlChecks.adverseMedia ? (
                          <ExclamationTriangleIcon className="w-6 h-6 text-red-600" />
                        ) : (
                          <CheckCircleIcon className="w-6 h-6 text-green-600" />
                        )}
                      </div>
                      <div className="mt-2 text-sm">
                        Status:{" "}
                        <span
                          className={
                            selectedKYC.amlChecks.adverseMedia
                              ? "text-red-700"
                              : "text-green-700"
                          }
                        >
                          {selectedKYC.amlChecks.adverseMedia
                            ? "FLAGGED"
                            : "CLEAR"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600">
                      Last AML Check:{" "}
                      {formatDate(selectedKYC.amlChecks.checkDate)}
                    </div>
                  </div>

                  {/* Compliance Rules */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Compliance Rules Status
                    </h4>
                    <div className="space-y-3">
                      {kycComplianceRules.map((rule) => (
                        <div
                          key={rule.id}
                          className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                        >
                          <div>
                            <div className="font-medium text-gray-900">
                              {rule.name}
                            </div>
                            <div className="text-sm text-gray-600">
                              {rule.description}
                            </div>
                          </div>
                          <div className="flex items-center">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                rule.priority === "critical"
                                  ? "text-red-700 bg-red-100"
                                  : rule.priority === "high"
                                  ? "text-orange-700 bg-orange-100"
                                  : rule.priority === "medium"
                                  ? "text-yellow-700 bg-yellow-100"
                                  : "text-gray-700 bg-gray-100"
                              }`}
                            >
                              {rule.priority}
                            </span>
                            {rule.enabled ? (
                              <CheckCircleIcon className="w-5 h-5 text-green-600 ml-2" />
                            ) : (
                              <XCircleIcon className="w-5 h-5 text-gray-400 ml-2" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === "history" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Verification History
                  </h3>

                  {/* Agent Information */}
                  {selectedKYC.verifiedBy && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">
                        Verified By
                      </h4>
                      {(() => {
                        const agent = kycAgents.find(
                          (agent) => agent.id === selectedKYC.verifiedBy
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
                                {agent.verificationCount} verifications •{" "}
                                {agent.approvalRate}% approval rate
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
                    <h4 className="font-medium text-gray-900 mb-3">Timeline</h4>
                    <div className="space-y-4">
                      <div className="flex">
                        <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 mr-4"></div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            Application Submitted
                          </div>
                          <div className="text-sm text-gray-600">
                            {formatDate(selectedKYC.submissionDate)}
                          </div>
                        </div>
                      </div>

                      {selectedKYC.verificationDate && (
                        <div className="flex">
                          <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2 mr-4"></div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {selectedKYC.status === "verified"
                                ? "Verification Completed"
                                : selectedKYC.status === "rejected"
                                ? "Application Rejected"
                                : "Status Updated"}
                            </div>
                            <div className="text-sm text-gray-600">
                              {formatDate(selectedKYC.verificationDate)}
                            </div>
                          </div>
                        </div>
                      )}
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

export default KYCVerification;
