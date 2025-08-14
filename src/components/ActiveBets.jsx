import React, { useState, useEffect } from "react";
import { bettingManagementData, bettingLimits } from "../utils/fakeData";
import {
  PlayIcon,
  PauseIcon,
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
  MapPinIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  UserIcon,
  CalendarIcon,
  TrophyIcon,
  FireIcon,
  ShieldExclamationIcon,
  BanknotesIcon,
  StopIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";

const ActiveBets = () => {
  const [selectedBet, setSelectedBet] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSport, setFilterSport] = useState("all");
  const [filterRisk, setFilterRisk] = useState("all");
  const [sortBy, setSortBy] = useState("placedAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Auto-refresh functionality
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        console.log("Refreshing active bets data...");
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const statusOptions = ["all", "pending", "live", "cashout_available"];
  const sportOptions = [
    "all",
    "football",
    "basketball",
    "tennis",
    "baseball",
    "hockey",
  ];
  const riskOptions = ["all", "high", "medium", "low"];

  const getStatusColor = (status) => {
    const colors = {
      pending: "bg-yellow-100 text-yellow-800",
      live: "bg-green-100 text-green-800",
      settled: "bg-blue-100 text-blue-800",
      void: "bg-gray-100 text-gray-800",
      high: "bg-red-100 text-red-800",
      medium: "bg-orange-100 text-orange-800",
      low: "bg-green-100 text-green-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case "high":
        return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
      case "medium":
        return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
      case "low":
        return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
      default:
        return <CheckCircleIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getSportIcon = (sport) => {
    const icons = {
      football: <TrophyIcon className="h-5 w-5" />,
      basketball: <TrophyIcon className="h-5 w-5" />,
      tennis: <TrophyIcon className="h-5 w-5" />,
      baseball: <TrophyIcon className="h-5 w-5" />,
      hockey: <TrophyIcon className="h-5 w-5" />,
      multiple: <ChartBarIcon className="h-5 w-5" />,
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

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return formatDate(date);
  };

  // Filter and sort bets
  const filteredBets = bettingManagementData.activeBets
    .filter((bet) => {
      if (filterStatus !== "all" && bet.status !== filterStatus) return false;
      if (filterSport !== "all" && bet.sport !== filterSport) return false;
      if (filterRisk !== "all" && bet.riskLevel !== filterRisk) return false;
      if (
        searchTerm &&
        !bet.event.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !bet.userName.toLowerCase().includes(searchTerm.toLowerCase())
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

  const voidBet = (betId) => {
    console.log(`Voiding bet ${betId}`);
    // In real app, this would make an API call
  };

  const suspendBet = (betId) => {
    console.log(`Suspending bet ${betId}`);
    // In real app, this would make an API call
  };

  const settleBet = (betId, result) => {
    console.log(`Settling bet ${betId} with result: ${result}`);
    // In real app, this would make an API call
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Active Bets</h1>
            <p className="mt-2 text-gray-600">
              Monitor and manage all active betting positions
            </p>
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
              {autoRefresh ? "Live" : "Paused"}
            </button>
            {autoRefresh && (
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
                <span className="text-sm text-green-600">Auto-refreshing</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <ClockIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Bets</p>
              <p className="text-2xl font-bold text-blue-600">
                {bettingManagementData.bettingStats.totalActiveBets}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Stake</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(
                  bettingManagementData.bettingStats.totalActiveStake
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-full">
              <BanknotesIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Potential Win</p>
              <p className="text-2xl font-bold text-yellow-600">
                {formatCurrency(
                  bettingManagementData.bettingStats.totalPotentialWin
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <ShieldExclamationIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                High Risk Bets
              </p>
              <p className="text-2xl font-bold text-red-600">
                {bettingManagementData.bettingStats.highRiskBets}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search bets or users..."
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
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {riskOptions.map((risk) => (
                <option key={risk} value={risk}>
                  {risk === "all"
                    ? "All Risk Levels"
                    : risk.charAt(0).toUpperCase() + risk.slice(1) + " Risk"}
                </option>
              ))}
            </select>
          </div>

          <div className="text-sm text-gray-600">
            {filteredBets.length} of {bettingManagementData.activeBets.length}{" "}
            bets
          </div>
        </div>
      </div>

      {/* Bets Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bet Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Event
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stake/Win
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Risk
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredBets.map((bet) => (
                <tr
                  key={bet.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedBet(bet)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="p-2 bg-gray-100 rounded-lg mr-3">
                        {getSportIcon(bet.sport)}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {bet.id}
                        </div>
                        <div className="text-sm text-gray-500">
                          {bet.betType}
                        </div>
                        <div className="text-xs text-gray-400">
                          Odds: {bet.odds}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {bet.userName}
                      </div>
                      <div className="text-sm text-gray-500">{bet.userId}</div>
                      <div className="text-xs text-gray-400 flex items-center">
                        <MapPinIcon className="h-3 w-3 mr-1" />
                        {bet.location}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {bet.event}
                      </div>
                      <div className="text-sm text-gray-500">
                        {bet.selection}
                      </div>
                      <div className="text-xs text-gray-400 flex items-center">
                        <CalendarIcon className="h-3 w-3 mr-1" />
                        {formatDate(bet.eventDate)}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {formatCurrency(bet.stake)}
                      </div>
                      <div className="text-sm text-green-600">
                        {formatCurrency(bet.potentialWin)}
                      </div>
                      {bet.isCashOutAvailable && (
                        <div className="text-xs text-blue-500">
                          Cash out: {formatCurrency(bet.cashOutValue)}
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        bet.status
                      )}`}
                    >
                      {bet.status}
                    </span>
                    <div className="text-xs text-gray-500 mt-1">
                      {formatTimeAgo(bet.placedAt)}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getRiskIcon(bet.riskLevel)}
                      <span
                        className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          bet.riskLevel
                        )}`}
                      >
                        {bet.riskLevel}
                      </span>
                    </div>
                    {bet.suspiciousFlags.length > 0 && (
                      <div className="text-xs text-orange-600 mt-1">
                        {bet.suspiciousFlags.length} flags
                      </div>
                    )}
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBet(bet);
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          suspendBet(bet.id);
                        }}
                        className="text-orange-600 hover:text-orange-800"
                      >
                        <StopIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          voidBet(bet.id);
                        }}
                        className="text-red-600 hover:text-red-800"
                      >
                        <XCircleIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bet Detail Modal */}
      {selectedBet && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-medium text-gray-900">
                  Bet Details - {selectedBet.id}
                </h3>
                <button
                  onClick={() => setSelectedBet(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bet Information */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Bet Information
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Bet ID:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.id}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Type:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.betType}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Sport:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.sport}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Market:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.market.replace("_", " ")}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Odds:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.odds}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Bookmaker:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.bookmaker}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Event Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-500">Event:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.event}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Selection:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.selection}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Event Date:</span>
                        <span className="ml-2 font-medium">
                          {formatDate(selectedBet.eventDate)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">League:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.league}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      User Information
                    </h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">User:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.userName}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">User ID:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.userId}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Location:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.location}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Device:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.deviceInfo}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">IP Address:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.ipAddress}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Placed At:</span>
                        <span className="ml-2 font-medium">
                          {formatDate(selectedBet.placedAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedBet.suspiciousFlags.length > 0 && (
                    <div className="bg-red-50 p-4 rounded-lg">
                      <h4 className="text-md font-medium text-gray-900 mb-3">
                        Risk Flags
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedBet.suspiciousFlags.map((flag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full"
                          >
                            {flag.replace("_", " ")}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Panel */}
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Financial Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Stake:</span>
                        <span className="font-bold">
                          {formatCurrency(selectedBet.stake)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Potential Win:</span>
                        <span className="font-bold text-green-600">
                          {formatCurrency(selectedBet.potentialWin)}
                        </span>
                      </div>
                      {selectedBet.isCashOutAvailable && (
                        <div className="flex justify-between">
                          <span>Cash Out Value:</span>
                          <span className="font-bold text-blue-600">
                            {formatCurrency(selectedBet.cashOutValue)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Risk Assessment
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Risk Level:</span>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            selectedBet.riskLevel
                          )}`}
                        >
                          {selectedBet.riskLevel}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            selectedBet.status
                          )}`}
                        >
                          {selectedBet.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Suspicious Flags:</span>
                        <span className="font-medium">
                          {selectedBet.suspiciousFlags.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Quick Actions
                    </h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => suspendBet(selectedBet.id)}
                        className="w-full px-3 py-2 bg-orange-600 text-white rounded-md text-sm hover:bg-orange-700"
                      >
                        Suspend Bet
                      </button>
                      <button
                        onClick={() => voidBet(selectedBet.id)}
                        className="w-full px-3 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
                      >
                        Void Bet
                      </button>
                      {selectedBet.status === "live" && (
                        <button
                          onClick={() => settleBet(selectedBet.id, "manual")}
                          className="w-full px-3 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700"
                        >
                          Manual Settlement
                        </button>
                      )}
                      <button className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        Generate Report
                      </button>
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
};

export default ActiveBets;
