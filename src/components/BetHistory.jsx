import React, { useState, useEffect } from "react";
import { bettingManagementData, bettingLimits } from "../utils/fakeData";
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
  ArrowUpIcon,
  ArrowDownIcon,
  MapPinIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  UserIcon,
  CalendarIcon,
  TrophyIcon,
  FireIcon,
  ShieldExclamationIcon,
  BanknotesIcon,
  DocumentTextIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  TicketIcon,
  LockClosedIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
} from "@heroicons/react/24/outline";

const BetHistory = () => {
  const [selectedBet, setSelectedBet] = useState(null);
  const [filterResult, setFilterResult] = useState("all");
  const [filterSport, setFilterSport] = useState("all");
  const [filterRisk, setFilterRisk] = useState("all");
  const [sortBy, setSortBy] = useState("settledAt");
  const [sortOrder, setSortOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const resultOptions = ["all", "won", "lost", "void", "partial"];
  const sportOptions = [
    "all",
    "football",
    "basketball",
    "tennis",
    "baseball",
    "hockey",
  ];
  const riskOptions = ["all", "high", "medium", "low"];

  const getResultColor = (result) => {
    const colors = {
      won: "bg-green-100 text-green-800",
      lost: "bg-red-100 text-red-800",
      void: "bg-gray-100 text-gray-800",
      partial: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800",
      medium: "bg-orange-100 text-orange-800",
      low: "bg-green-100 text-green-800",
    };
    return colors[result] || "bg-gray-100 text-gray-800";
  };

  const getResultIcon = (result) => {
    switch (result) {
      case "won":
        return <HandThumbUpIcon className="h-5 w-5 text-green-500" />;
      case "lost":
        return <HandThumbDownIcon className="h-5 w-5 text-red-500" />;
      case "void":
        return <LockClosedIcon className="h-5 w-5 text-gray-500" />;
      case "partial":
        return <TicketIcon className="h-5 w-5 text-yellow-500" />;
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

  const calculateReturn = (payout, stake) => {
    return payout - stake;
  };

  const calculateROI = (payout, stake) => {
    if (stake === 0) return 0;
    return (((payout - stake) / stake) * 100).toFixed(1);
  };

  // Filter and sort bets
  const filteredBets = bettingManagementData.betHistory
    .filter((bet) => {
      if (filterResult !== "all" && bet.result !== filterResult) return false;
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

  // Pagination
  const totalPages = Math.ceil(filteredBets.length / itemsPerPage);
  const paginatedBets = filteredBets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics calculations
  const calculateStats = () => {
    const totalBets = filteredBets.length;
    const wonBets = filteredBets.filter((bet) => bet.result === "won").length;
    const totalStake = filteredBets.reduce((sum, bet) => sum + bet.stake, 0);
    const totalPayout = filteredBets.reduce((sum, bet) => sum + bet.payout, 0);
    const totalReturn = totalPayout - totalStake;
    const winRate =
      totalBets > 0 ? ((wonBets / totalBets) * 100).toFixed(1) : 0;
    const roi =
      totalStake > 0 ? ((totalReturn / totalStake) * 100).toFixed(1) : 0;

    return {
      totalBets,
      wonBets,
      totalStake,
      totalPayout,
      totalReturn,
      winRate,
      roi,
    };
  };

  const stats = calculateStats();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bet History</h1>
            <p className="mt-2 text-gray-600">
              Comprehensive betting history analysis and settlement tracking
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2">
              <div className="text-sm text-green-600">Win Rate</div>
              <div className="text-2xl font-bold text-green-800">
                {stats.winRate}%
              </div>
            </div>
            <div
              className={`border rounded-lg px-4 py-2 ${
                stats.roi >= 0
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div
                className={`text-sm ${
                  stats.roi >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                ROI
              </div>
              <div
                className={`text-2xl font-bold flex items-center ${
                  stats.roi >= 0 ? "text-green-800" : "text-red-800"
                }`}
              >
                {stats.roi >= 0 ? (
                  <ArrowTrendingUpIcon className="h-6 w-6 mr-1" />
                ) : (
                  <ArrowTrendingDownIcon className="h-6 w-6 mr-1" />
                )}
                {stats.roi}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <TicketIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Bets</p>
              <p className="text-2xl font-bold text-blue-600">
                {stats.totalBets}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <CurrencyDollarIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Stake</p>
              <p className="text-2xl font-bold text-orange-600">
                {formatCurrency(stats.totalStake)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full">
              <BanknotesIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Payout</p>
              <p className="text-2xl font-bold text-purple-600">
                {formatCurrency(stats.totalPayout)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div
              className={`p-3 rounded-full ${
                stats.totalReturn >= 0 ? "bg-green-100" : "bg-red-100"
              }`}
            >
              {stats.totalReturn >= 0 ? (
                <ArrowTrendingUpIcon className="h-6 w-6 text-green-600" />
              ) : (
                <ArrowTrendingDownIcon className="h-6 w-6 text-red-600" />
              )}
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Net Return</p>
              <p
                className={`text-2xl font-bold ${
                  stats.totalReturn >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {formatCurrency(stats.totalReturn)}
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
              value={filterResult}
              onChange={(e) => setFilterResult(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {resultOptions.map((result) => (
                <option key={result} value={result}>
                  {result === "all"
                    ? "All Results"
                    : result.charAt(0).toUpperCase() + result.slice(1)}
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
            {filteredBets.length} of {bettingManagementData.betHistory.length}{" "}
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
                  Stake/Payout
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Result
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedBets.map((bet) => (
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
                      <div
                        className={`text-sm ${
                          bet.payout > bet.stake
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {formatCurrency(bet.payout)}
                      </div>
                      <div
                        className={`text-xs ${
                          calculateReturn(bet.payout, bet.stake) >= 0
                            ? "text-green-500"
                            : "text-red-500"
                        }`}
                      >
                        {calculateReturn(bet.payout, bet.stake) >= 0 ? "+" : ""}
                        {formatCurrency(calculateReturn(bet.payout, bet.stake))}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getResultIcon(bet.result)}
                      <span
                        className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getResultColor(
                          bet.result
                        )}`}
                      >
                        {bet.result}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {formatDate(bet.settledAt)}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {bet.finalScore}
                    </div>
                    <div
                      className={`text-xs ${
                        calculateROI(bet.payout, bet.stake) >= 0
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      ROI: {calculateROI(bet.payout, bet.stake) >= 0 ? "+" : ""}
                      {calculateROI(bet.payout, bet.stake)}%
                    </div>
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
                          console.log(`Generating report for bet ${bet.id}`);
                        }}
                        className="text-gray-600 hover:text-gray-800"
                      >
                        <DocumentTextIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing{" "}
                <span className="font-medium">
                  {(currentPage - 1) * itemsPerPage + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium">
                  {Math.min(currentPage * itemsPerPage, filteredBets.length)}
                </span>{" "}
                of <span className="font-medium">{filteredBets.length}</span>{" "}
                results
              </p>
            </div>
            <div>
              <nav
                className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                aria-label="Pagination"
              >
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                >
                  <ChevronLeftIcon className="h-5 w-5" />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      currentPage === i + 1
                        ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                        : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                >
                  <ChevronRightIcon className="h-5 w-5" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Bet Detail Modal */}
      {selectedBet && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-3/4 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-medium text-gray-900">
                  Bet History Details - {selectedBet.id}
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
                          {selectedBet.market}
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
                        <span className="text-gray-500">Final Score:</span>
                        <span className="ml-2 font-medium">
                          {selectedBet.finalScore}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Settlement Date:</span>
                        <span className="ml-2 font-medium">
                          {formatDate(selectedBet.settledAt)}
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
                </div>

                {/* Financial Summary Panel */}
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Financial Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Stake:</span>
                        <span className="font-bold">
                          {formatCurrency(selectedBet.stake)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Payout:</span>
                        <span
                          className={`font-bold ${
                            selectedBet.payout > selectedBet.stake
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {formatCurrency(selectedBet.payout)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t pt-2">
                        <span>Net Return:</span>
                        <span
                          className={`font-bold ${
                            calculateReturn(
                              selectedBet.payout,
                              selectedBet.stake
                            ) >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {calculateReturn(
                            selectedBet.payout,
                            selectedBet.stake
                          ) >= 0
                            ? "+"
                            : ""}
                          {formatCurrency(
                            calculateReturn(
                              selectedBet.payout,
                              selectedBet.stake
                            )
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>ROI:</span>
                        <span
                          className={`font-bold ${
                            calculateROI(
                              selectedBet.payout,
                              selectedBet.stake
                            ) >= 0
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {calculateROI(
                            selectedBet.payout,
                            selectedBet.stake
                          ) >= 0
                            ? "+"
                            : ""}
                          {calculateROI(selectedBet.payout, selectedBet.stake)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Settlement Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span>Result:</span>
                        <div className="flex items-center">
                          {getResultIcon(selectedBet.result)}
                          <span
                            className={`ml-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getResultColor(
                              selectedBet.result
                            )}`}
                          >
                            {selectedBet.result}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span>Settlement Time:</span>
                        <span className="font-medium">
                          {formatDate(selectedBet.settledAt)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Risk Level:</span>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getResultColor(
                            selectedBet.riskLevel
                          )}`}
                        >
                          {selectedBet.riskLevel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="text-md font-medium text-gray-900 mb-3">
                      Actions
                    </h4>
                    <div className="space-y-2">
                      <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
                        View Full Report
                      </button>
                      <button className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        Export Details
                      </button>
                      <button className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm hover:bg-gray-50">
                        Dispute Resolution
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

export default BetHistory;
