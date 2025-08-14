import React, { useState, useEffect } from "react";
import { settlementsData } from "../utils/fakeData";
import {
  ClockIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowPathIcon,
  TrophyIcon,
  FireIcon,
  ShieldExclamationIcon,
  BanknotesIcon,
  DocumentTextIcon,
  UserIcon,
  CalendarIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
  PauseIcon,
  PlayIcon,
  TicketIcon,
  AdjustmentsHorizontalIcon,
  ChatBubbleLeftEllipsisIcon,
  ExclamationCircleIcon,
  LockClosedIcon,
  ScaleIcon,
  ChartPieIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  BuildingOfficeIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

const Settlements = () => {
  const [selectedSettlement, setSelectedSettlement] = useState(null);
  const [selectedDispute, setSelectedDispute] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSport, setFilterSport] = useState("all");
  const [sortBy, setSortBy] = useState("completedAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTab, setSelectedTab] = useState("pending-settlements");

  const statusOptions = [
    "all",
    "pending_verification",
    "auto_settling",
    "manual_review",
    "settled",
  ];
  const sportOptions = [
    "all",
    "football",
    "basketball",
    "tennis",
    "baseball",
    "hockey",
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending_verification: "bg-yellow-100 text-yellow-800",
      auto_settling: "bg-blue-100 text-blue-800",
      manual_review: "bg-orange-100 text-orange-800",
      settled: "bg-green-100 text-green-800",
      under_review: "bg-purple-100 text-purple-800",
      investigating: "bg-red-100 text-red-800",
      resolved: "bg-green-100 text-green-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      urgent: "bg-red-100 text-red-800",
      high: "bg-orange-100 text-orange-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800",
    };
    return colors[priority] || "bg-gray-100 text-gray-800";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending_verification":
        return <ClockIcon className="h-5 w-5 text-yellow-500" />;
      case "auto_settling":
        return <ArrowPathIcon className="h-5 w-5 text-blue-500" />;
      case "manual_review":
        return <EyeIcon className="h-5 w-5 text-orange-500" />;
      case "settled":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      case "under_review":
        return <ExclamationCircleIcon className="h-5 w-5 text-purple-500" />;
      case "investigating":
        return <MagnifyingGlassIcon className="h-5 w-5 text-red-500" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSportIcon = (sport) => {
    const icons = {
      football: <TrophyIcon className="h-5 w-5" />,
      basketball: <TrophyIcon className="h-5 w-5" />,
      tennis: <TrophyIcon className="h-5 w-5" />,
      baseball: <TrophyIcon className="h-5 w-5" />,
      hockey: <TrophyIcon className="h-5 w-5" />,
    };
    return icons[sport] || <TrophyIcon className="h-5 w-5" />;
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
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  // Filter and sort settlements
  const filteredSettlements = settlementsData.pendingSettlements
    .filter((settlement) => {
      if (filterStatus !== "all" && settlement.status !== filterStatus)
        return false;
      if (filterSport !== "all" && settlement.sport !== filterSport)
        return false;
      if (
        searchTerm &&
        !settlement.event.toLowerCase().includes(searchTerm.toLowerCase())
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

  const settleEvent = (settlementId) => {
    console.log(`Settling event ${settlementId}`);
    // In real app, this would make an API call
  };

  const reviewSettlement = (settlementId) => {
    console.log(`Reviewing settlement ${settlementId}`);
    // In real app, this would make an API call
  };

  const resolveDispute = (disputeId, resolution) => {
    console.log(
      `Resolving dispute ${disputeId} with resolution: ${resolution}`
    );
    // In real app, this would make an API call
  };

  const tabs = [
    { id: "pending-settlements", name: "Pending Settlements", icon: ClockIcon },
    { id: "settled-events", name: "Settled Events", icon: CheckCircleIcon },
    {
      id: "dispute-management",
      name: "Dispute Management",
      icon: ChatBubbleLeftEllipsisIcon,
    },
    {
      id: "performance-metrics",
      name: "Performance Metrics",
      icon: ChartBarIcon,
    },
    {
      id: "settlement-stats",
      name: "Settlement Statistics",
      icon: ChartPieIcon,
    },
    { id: "quality-control", name: "Quality Control", icon: StarIcon },
  ];

  const renderTabContent = () => {
    switch (selectedTab) {
      case "pending-settlements":
        return renderPendingSettlements();
      case "settled-events":
        return renderSettledEvents();
      case "dispute-management":
        return renderDisputeManagement();
      case "performance-metrics":
        return renderPerformanceMetrics();
      case "settlement-stats":
        return renderSettlementStats();
      case "quality-control":
        return renderQualityControl();
      default:
        return renderPendingSettlements();
    }
  };

  const renderPendingSettlements = () => (
    <div className="space-y-6">
      {/* Control Panel */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search events..."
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
              value={filterSport}
              onChange={(e) => setFilterSport(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sportOptions.map((sport) => (
                <option key={sport} value={sport}>
                  {sport === "all"
                    ? "All Sports"
                    : sport.charAt(0).toUpperCase() + sport.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600">
            {filteredSettlements.length} pending settlements
          </div>
        </div>
      </div>

      {/* Settlements List */}
      <div className="space-y-4">
        {filteredSettlements.map((settlement) => (
          <div
            key={settlement.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {getSportIcon(settlement.sport)}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {settlement.event}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{settlement.league}</span>
                      <span>
                        Completed: {formatDate(settlement.completedAt)}
                      </span>
                      <span>Score: {settlement.finalScore}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    {getStatusIcon(settlement.status)}
                    <span
                      className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        settlement.status
                      )}`}
                    >
                      {settlement.status.replace("_", " ")}
                    </span>
                  </div>
                  {settlement.priority && (
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(
                        settlement.priority
                      )}`}
                    >
                      {settlement.priority}
                    </span>
                  )}
                  <button
                    onClick={() =>
                      setSelectedSettlement(
                        selectedSettlement?.id === settlement.id
                          ? null
                          : settlement
                      )
                    }
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Total Bets</div>
                  <div className="text-lg font-bold text-gray-900">
                    {settlement.totalBets.toLocaleString()}
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-sm text-blue-600">Total Stake</div>
                  <div className="text-lg font-bold text-blue-900">
                    {formatCurrency(settlement.totalStake)}
                  </div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-sm text-green-600">Total Payout</div>
                  <div className="text-lg font-bold text-green-900">
                    {formatCurrency(settlement.totalPayout)}
                  </div>
                </div>
                <div
                  className={`p-3 rounded-lg ${
                    settlement.netResult >= 0 ? "bg-green-50" : "bg-red-50"
                  }`}
                >
                  <div
                    className={`text-sm ${
                      settlement.netResult >= 0
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    Net Result
                  </div>
                  <div
                    className={`text-lg font-bold ${
                      settlement.netResult >= 0
                        ? "text-green-900"
                        : "text-red-900"
                    }`}
                  >
                    {formatCurrency(settlement.netResult)}
                  </div>
                </div>
              </div>

              {settlement.verificationRequired && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center">
                    <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
                    <div>
                      <div className="font-medium text-orange-800">
                        Verification Required
                      </div>
                      <div className="text-orange-700 text-sm">
                        {settlement.verificationReason?.replace("_", " ")}
                      </div>
                      {settlement.assignedAnalyst && (
                        <div className="text-orange-600 text-sm">
                          Assigned to: {settlement.assignedAnalyst}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Expected settlement:{" "}
                  {formatDate(settlement.estimatedSettlementTime)}
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => reviewSettlement(settlement.id)}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                  >
                    Review
                  </button>
                  {settlement.status === "pending_verification" && (
                    <button
                      onClick={() => settleEvent(settlement.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                    >
                      Approve Settlement
                    </button>
                  )}
                </div>
              </div>

              {/* Markets Details */}
              {selectedSettlement?.id === settlement.id && (
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">
                    Market Details
                  </h4>
                  <div className="space-y-3">
                    {settlement.markets.map((market) => (
                      <div
                        key={market.marketId}
                        className="bg-gray-50 p-4 rounded-lg"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">
                            {market.marketName}
                          </span>
                          <span className="text-sm text-gray-600">
                            Correct: {market.correctOutcome}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Bets:</span>
                            <span className="ml-1 font-medium">
                              {market.totalBets.toLocaleString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Stake:</span>
                            <span className="ml-1 font-medium">
                              {formatCurrency(market.totalStake)}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Payout:</span>
                            <span className="ml-1 font-medium">
                              {formatCurrency(market.totalPayout)}
                            </span>
                          </div>
                          <div>
                            <span
                              className={`${
                                market.profitLoss >= 0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              P&L:
                            </span>
                            <span
                              className={`ml-1 font-medium ${
                                market.profitLoss >= 0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {formatCurrency(market.profitLoss)}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Disputes:</span>
                            <span
                              className={`ml-1 font-medium ${
                                market.disputedBets > 0
                                  ? "text-red-600"
                                  : "text-green-600"
                              }`}
                            >
                              {market.disputedBets}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettledEvents = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Recently Settled Events
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sport
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Settlement
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Financial
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quality
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {settlementsData.settledEvents.map((settlement) => (
                <tr key={settlement.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="p-2 bg-gray-100 rounded-lg mr-3">
                        {getSportIcon(settlement.sport)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {settlement.event}
                        </div>
                        <div className="text-sm text-gray-500">
                          {settlement.league}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                    {settlement.sport}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {settlement.finalScore}
                    </div>
                    <div className="text-sm text-gray-500">
                      {formatDate(settlement.completedAt)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatDate(settlement.settledAt)}
                    </div>
                    <div className="text-sm text-gray-500">
                      {settlement.settlementTime}m settlement
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatCurrency(settlement.totalStake)} stake
                    </div>
                    <div
                      className={`text-sm ${
                        settlement.netResult >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {formatCurrency(settlement.netResult)} net
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-2 w-16 bg-gray-200 rounded-full">
                        <div
                          className="h-2 bg-green-500 rounded-full"
                          style={{ width: `${settlement.qualityScore}%` }}
                        ></div>
                      </div>
                      <span className="ml-2 text-sm text-gray-600">
                        {settlement.qualityScore}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button
                      onClick={() => setSelectedSettlement(settlement)}
                      className="text-blue-600 hover:text-blue-800 mr-3"
                    >
                      <EyeIcon className="h-4 w-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800">
                      <DocumentTextIcon className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderDisputeManagement = () => (
    <div className="space-y-6">
      {/* Open Disputes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Open Disputes</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {settlementsData.disputeManagement.openDisputes.map((dispute) => (
              <div
                key={dispute.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <ChatBubbleLeftEllipsisIcon className="h-5 w-5 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {dispute.userName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {dispute.event}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(
                        dispute.priority
                      )}`}
                    >
                      {dispute.priority}
                    </span>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        dispute.status
                      )}`}
                    >
                      {dispute.status.replace("_", " ")}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                  <div>
                    <span className="text-sm text-gray-500">Dispute Type:</span>
                    <span className="ml-2 text-sm font-medium text-gray-900">
                      {dispute.disputeType.replace("_", " ")}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">Stake:</span>
                    <span className="ml-2 text-sm font-medium text-gray-900">
                      {formatCurrency(dispute.stake)}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">
                      Claimed Payout:
                    </span>
                    <span className="ml-2 text-sm font-medium text-gray-900">
                      {formatCurrency(dispute.claimedPayout)}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg mb-3">
                  <div className="text-sm text-gray-700">
                    {dispute.description}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>Created: {formatTimeAgo(dispute.createdAt)}</span>
                    <span>Assigned: {dispute.assignedAnalyst}</span>
                    <span>Customer: {dispute.customerTier}</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() =>
                        resolveDispute(dispute.id, "favor_customer")
                      }
                      className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                    >
                      Favor Customer
                    </button>
                    <button
                      onClick={() => resolveDispute(dispute.id, "favor_house")}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                    >
                      Favor House
                    </button>
                    <button
                      onClick={() => setSelectedDispute(dispute)}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                    >
                      Review
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resolved Disputes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Recently Resolved Disputes
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Resolution
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {settlementsData.disputeManagement.resolvedDisputes.map(
                (dispute) => (
                  <tr key={dispute.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {dispute.userName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {dispute.event}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {dispute.disputeType.replace("_", " ")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          dispute.resolution === "favor_customer"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {dispute.resolution.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(dispute.resolutionAmount)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {dispute.resolutionTime}m
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderPerformanceMetrics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <ScaleIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Settlement Accuracy
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {settlementsData.performanceMetrics.settlementAccuracy}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <ArrowPathIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Automation Rate
              </p>
              <p className="text-2xl font-bold text-green-600">
                {settlementsData.performanceMetrics.automationRate}%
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
                Avg Resolution Time
              </p>
              <p className="text-2xl font-bold text-yellow-600">
                {settlementsData.performanceMetrics.averageResolutionTime}m
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full">
              <HandThumbUpIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Customer Satisfaction
              </p>
              <p className="text-2xl font-bold text-purple-600">
                {settlementsData.performanceMetrics.customerSatisfaction}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Performance Breakdown
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Operational Efficiency
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${settlementsData.performanceMetrics.operationalEfficiency}%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {settlementsData.performanceMetrics.operationalEfficiency}%
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Risk Mitigation
              </span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{
                      width: `${settlementsData.performanceMetrics.riskMitigation}%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {settlementsData.performanceMetrics.riskMitigation}%
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Quality Metrics
          </h3>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full">
              <div className="text-3xl font-bold text-purple-600">A+</div>
            </div>
            <div className="mt-4">
              <div className="text-lg font-semibold text-gray-900">
                Overall Grade
              </div>
              <div className="text-sm text-gray-600">
                Based on accuracy, speed, and customer satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettlementStats = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Last 24 Hours
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Events</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last24Hours.totalEvents}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Auto Settled</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last24Hours.autoSettled}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Avg Settlement Time</span>
              <span className="text-sm font-medium text-gray-900">
                {
                  settlementsData.settlementStats.last24Hours
                    .averageSettlementTime
                }
                m
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Dispute Rate</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last24Hours.disputeRate}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Last 7 Days
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Events</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last7Days.totalEvents}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Auto Settled</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last7Days.autoSettled}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Avg Settlement Time</span>
              <span className="text-sm font-medium text-gray-900">
                {
                  settlementsData.settlementStats.last7Days
                    .averageSettlementTime
                }
                m
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Dispute Rate</span>
              <span className="text-sm font-medium text-gray-900">
                {settlementsData.settlementStats.last7Days.disputeRate}%
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Financial Impact
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">24h Stake</span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(
                  settlementsData.settlementStats.last24Hours.totalStake
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">24h Payout</span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(
                  settlementsData.settlementStats.last24Hours.totalPayout
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span
                className={`text-sm ${
                  settlementsData.settlementStats.last24Hours.netResult >= 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                24h Net Result
              </span>
              <span
                className={`text-sm font-medium ${
                  settlementsData.settlementStats.last24Hours.netResult >= 0
                    ? "text-green-900"
                    : "text-red-900"
                }`}
              >
                {formatCurrency(
                  settlementsData.settlementStats.last24Hours.netResult
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Monthly Trends</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Events
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Auto Settlement Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Settlement Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Net Result
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dispute Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {settlementsData.settlementStats.monthlyTrends.map(
                (month, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {month.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {month.totalEvents.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {month.autoSettlementRate}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {month.averageSettlementTime}m
                    </td>
                    <td
                      className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                        month.netResult >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {formatCurrency(month.netResult)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {month.disputeRate}%
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderQualityControl = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <StarIcon className="h-6 w-6 text-blue-600 mr-3" />
          <div>
            <h3 className="text-lg font-medium text-blue-900">
              Quality Control Dashboard
            </h3>
            <p className="text-blue-700">
              Monitor settlement quality and implement improvements
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Quality Checklist
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Result Verification
                </div>
                <div className="text-sm text-gray-500">
                  Automated result verification against official sources
                </div>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-green-600 text-sm">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Settlement Review
                </div>
                <div className="text-sm text-gray-500">
                  Manual review for high-value settlements
                </div>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                <span className="text-green-600 text-sm">Active</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Dispute Prevention
                </div>
                <div className="text-sm text-gray-500">
                  Proactive identification of potential disputes
                </div>
              </div>
              <div className="flex items-center">
                <ExclamationTriangleIcon className="h-5 w-5 text-orange-500 mr-2" />
                <span className="text-orange-600 text-sm">Needs Attention</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Improvement Recommendations
          </h3>
          <div className="space-y-4">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="font-medium text-yellow-800">
                Reduce Manual Review Time
              </div>
              <div className="text-sm text-yellow-700">
                Implement additional automation rules to reduce manual
                intervention
              </div>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="font-medium text-blue-800">
                Enhanced Dispute Prevention
              </div>
              <div className="text-sm text-blue-700">
                Deploy ML models to predict potential disputes before they occur
              </div>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="font-medium text-green-800">
                Customer Communication
              </div>
              <div className="text-sm text-green-700">
                Improve automated notifications for settlement updates
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settlements</h1>
            <p className="mt-2 text-gray-600">
              Event settlement management, dispute resolution, and quality
              control
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
              <div className="text-sm text-blue-600">Pending Settlements</div>
              <div className="text-lg font-bold text-blue-800">
                {settlementsData.pendingSettlements.length}
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2">
              <div className="text-sm text-green-600">Automation Rate</div>
              <div className="text-lg font-bold text-green-800">
                {settlementsData.performanceMetrics.automationRate}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                    selectedTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="h-5 w-5 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
};

export default Settlements;
