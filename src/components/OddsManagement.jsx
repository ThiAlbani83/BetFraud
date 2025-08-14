import React, { useState, useEffect } from "react";
import { oddsManagementData } from "../utils/fakeData";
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
  TrophyIcon,
  FireIcon,
  ShieldExclamationIcon,
  BanknotesIcon,
  AdjustmentsHorizontalIcon,
  DocumentTextIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon,
  PlusIcon,
  LockClosedIcon,
  LockOpenIcon,
  BeakerIcon,
  CogIcon,
  ChartPieIcon,
  ScaleIcon,
  SignalIcon,
  CalendarIcon,
  UserIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const OddsManagement = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterSport, setFilterSport] = useState("all");
  const [sortBy, setSortBy] = useState("startTime");
  const [sortOrder, setSortOrder] = useState("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [selectedTab, setSelectedTab] = useState("live-odds");

  // Auto-refresh functionality
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        console.log("Refreshing odds data...");
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const statusOptions = ["all", "live", "upcoming", "suspended"];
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
      live: "bg-green-100 text-green-800",
      upcoming: "bg-blue-100 text-blue-800",
      suspended: "bg-red-100 text-red-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const getPriceMovementIcon = (movement) => {
    switch (movement) {
      case "up":
        return <ArrowUpIcon className="h-4 w-4 text-green-500" />;
      case "down":
        return <ArrowDownIcon className="h-4 w-4 text-red-500" />;
      default:
        return <MinusIcon className="h-4 w-4 text-gray-500" />;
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

  const formatTime = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(date));
  };

  // Filter and sort events
  const filteredEvents = oddsManagementData.liveOdds
    .filter((event) => {
      if (filterStatus !== "all" && event.status !== filterStatus) return false;
      if (filterSport !== "all" && event.sport !== filterSport) return false;
      if (
        searchTerm &&
        !event.event.toLowerCase().includes(searchTerm.toLowerCase())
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

  const adjustOdds = (eventId, marketId, outcomeId, adjustment) => {
    console.log(
      `Adjusting odds for ${eventId}/${marketId}/${outcomeId} by ${adjustment}`
    );
    // In real app, this would make an API call
  };

  const suspendMarket = (eventId, marketId) => {
    console.log(`Suspending market ${marketId} for event ${eventId}`);
    // In real app, this would make an API call
  };

  const activateMarket = (eventId, marketId) => {
    console.log(`Activating market ${marketId} for event ${eventId}`);
    // In real app, this would make an API call
  };

  const tabs = [
    { id: "live-odds", name: "Live Odds", icon: SignalIcon },
    { id: "margin-analysis", name: "Margin Analysis", icon: ChartPieIcon },
    {
      id: "risk-management",
      name: "Risk Management",
      icon: ShieldExclamationIcon,
    },
    { id: "trading-stats", name: "Trading Stats", icon: ChartBarIcon },
    { id: "odds-history", name: "Odds History", icon: ClockIcon },
    { id: "automated-rules", name: "Automated Rules", icon: CogIcon },
  ];

  const renderTabContent = () => {
    switch (selectedTab) {
      case "live-odds":
        return renderLiveOdds();
      case "margin-analysis":
        return renderMarginAnalysis();
      case "risk-management":
        return renderRiskManagement();
      case "trading-stats":
        return renderTradingStats();
      case "odds-history":
        return renderOddsHistory();
      case "automated-rules":
        return renderAutomatedRules();
      default:
        return renderLiveOdds();
    }
  };

  const renderLiveOdds = () => (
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
                    : status.charAt(0).toUpperCase() + status.slice(1)}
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
                <span className="text-sm text-green-600">Auto-updating</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map((event) => (
          <div
            key={event.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    {getSportIcon(event.sport)}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {event.event}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span>{event.league}</span>
                      <span>{formatDate(event.startTime)}</span>
                      {event.status === "live" && event.liveMinute && (
                        <span className="text-green-600 font-medium">
                          {event.liveMinute}'
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                      event.status
                    )}`}
                  >
                    {event.status}
                  </span>
                  <div className="text-sm text-gray-600">
                    <div>Volume: {formatCurrency(event.totalVolume)}</div>
                    <div>Margin: {event.marginPercentage}%</div>
                  </div>
                  <button
                    onClick={() =>
                      setSelectedEvent(
                        selectedEvent?.id === event.id ? null : event
                      )
                    }
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <EyeIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {event.riskFlags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {event.riskFlags.map((flag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full"
                    >
                      {flag.replace("_", " ")}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Markets */}
            <div className="p-4">
              <div className="space-y-4">
                {event.markets.map((market) => (
                  <div
                    key={market.marketId}
                    className="border border-gray-200 rounded-lg p-4"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">
                        {market.marketName}
                      </h4>
                      <div className="flex space-x-2">
                        <button
                          onClick={() =>
                            suspendMarket(event.id, market.marketId)
                          }
                          className="text-red-600 hover:text-red-800"
                        >
                          <LockClosedIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() =>
                            activateMarket(event.id, market.marketId)
                          }
                          className="text-green-600 hover:text-green-800"
                        >
                          <LockOpenIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {market.outcomes.map((outcome) => (
                        <div
                          key={outcome.outcomeId}
                          className="border border-gray-100 rounded-lg p-3"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">
                              {outcome.name}
                            </span>
                            <div className="flex items-center space-x-1">
                              {getPriceMovementIcon(outcome.priceMovement)}
                              <span
                                className={`text-sm font-bold ${
                                  outcome.priceMovement === "up"
                                    ? "text-green-600"
                                    : outcome.priceMovement === "down"
                                    ? "text-red-600"
                                    : "text-gray-600"
                                }`}
                              >
                                {outcome.currentOdds}
                              </span>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <div>Prev: {outcome.previousOdds}</div>
                            <div>Volume: {formatCurrency(outcome.volume)}</div>
                            <div>
                              Liability: {formatCurrency(outcome.liability)}
                            </div>
                            <div>Last: {formatTime(outcome.lastUpdate)}</div>
                          </div>
                          <div className="flex space-x-1 mt-2">
                            <button
                              onClick={() =>
                                adjustOdds(
                                  event.id,
                                  market.marketId,
                                  outcome.outcomeId,
                                  -0.05
                                )
                              }
                              className="flex-1 px-2 py-1 bg-red-100 text-red-800 rounded text-xs hover:bg-red-200"
                            >
                              -0.05
                            </button>
                            <button
                              onClick={() =>
                                adjustOdds(
                                  event.id,
                                  market.marketId,
                                  outcome.outcomeId,
                                  0.05
                                )
                              }
                              className="flex-1 px-2 py-1 bg-green-100 text-green-800 rounded text-xs hover:bg-green-200"
                            >
                              +0.05
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMarginAnalysis = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <ScaleIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Average Margin
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {oddsManagementData.marginAnalysis.averageMargin}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <TrophyIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Events</p>
              <p className="text-2xl font-bold text-green-600">
                {oddsManagementData.marginAnalysis.totalEvents}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-full">
              <ChartPieIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Optimal Range (2-4%)
              </p>
              <p className="text-2xl font-bold text-yellow-600">
                {oddsManagementData.marginAnalysis.marginDistribution["2-4%"]}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                High Margin (6%+)
              </p>
              <p className="text-2xl font-bold text-red-600">
                {oddsManagementData.marginAnalysis.marginDistribution["6%+"]}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Margin Distribution
        </h3>
        <div className="space-y-4">
          {Object.entries(
            oddsManagementData.marginAnalysis.marginDistribution
          ).map(([range, count]) => (
            <div key={range} className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">{range}</span>
              <div className="flex items-center space-x-4">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{
                      width: `${
                        (count /
                          oddsManagementData.marginAnalysis.totalEvents) *
                        100
                      }%`,
                    }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-8">{count}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            High Margin Events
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
                  Margin
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {oddsManagementData.marginAnalysis.topMarginEvents.map(
                (event) => (
                  <tr key={event.eventId}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {event.event}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">
                        {event.margin}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {event.reason.replace("_", " ")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button className="text-blue-600 hover:text-blue-800 mr-3">
                        Adjust
                      </button>
                      <button className="text-gray-600 hover:text-gray-800">
                        Review
                      </button>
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

  const renderRiskManagement = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full">
              <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-red-600">
                {oddsManagementData.riskManagement.activeAlerts}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <LockClosedIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Suspended Markets
              </p>
              <p className="text-2xl font-bold text-orange-600">
                {oddsManagementData.riskManagement.suspendedMarkets}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <AdjustmentsHorizontalIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Manual Overrides
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {oddsManagementData.riskManagement.manualOverrides}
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
              <p className="text-sm font-medium text-gray-600">
                Exposure Utilization
              </p>
              <p className="text-2xl font-bold text-green-600">
                {
                  oddsManagementData.riskManagement.dailyLimits
                    .utilizationPercentage
                }
                %
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Risk Exposure by Sport
          </h3>
          <div className="space-y-4">
            {Object.entries(oddsManagementData.riskManagement.riskExposure).map(
              ([sport, exposure]) => (
                <div key={sport} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {sport}
                  </span>
                  <div className="flex items-center space-x-4">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{
                          width: `${
                            (exposure /
                              Math.max(
                                ...Object.values(
                                  oddsManagementData.riskManagement.riskExposure
                                )
                              )) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-20 text-right">
                      {formatCurrency(exposure)}
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Daily Limits
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">
                Max Exposure Per Event
              </span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(
                  oddsManagementData.riskManagement.dailyLimits
                    .maxExposurePerEvent
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">
                Max Exposure Per Market
              </span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(
                  oddsManagementData.riskManagement.dailyLimits
                    .maxExposurePerMarket
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Current Exposure</span>
              <span className="text-sm font-medium text-gray-900">
                {formatCurrency(
                  oddsManagementData.riskManagement.dailyLimits.currentExposure
                )}
              </span>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Utilization</span>
                <span>
                  {
                    oddsManagementData.riskManagement.dailyLimits
                      .utilizationPercentage
                  }
                  %
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    oddsManagementData.riskManagement.dailyLimits
                      .utilizationPercentage > 90
                      ? "bg-red-600"
                      : oddsManagementData.riskManagement.dailyLimits
                          .utilizationPercentage > 70
                      ? "bg-yellow-600"
                      : "bg-green-600"
                  }`}
                  style={{
                    width: `${oddsManagementData.riskManagement.dailyLimits.utilizationPercentage}%`,
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTradingStats = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full">
              <ArrowPathIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Updates</p>
              <p className="text-2xl font-bold text-blue-600">
                {oddsManagementData.tradingStats.totalOddsUpdates.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full">
              <CogIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Auto Updates</p>
              <p className="text-2xl font-bold text-green-600">
                {oddsManagementData.tradingStats.autoUpdates.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <UserIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">
                Manual Updates
              </p>
              <p className="text-2xl font-bold text-orange-600">
                {oddsManagementData.tradingStats.manualUpdates.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-full">
              <ClockIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Frequency</p>
              <p className="text-2xl font-bold text-purple-600">
                {oddsManagementData.tradingStats.averageUpdateFrequency}s
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Price Movement Analysis
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {
                oddsManagementData.tradingStats.priceMovementAnalysis
                  .significantMoves
              }
            </div>
            <div className="text-sm text-gray-600">Significant Moves</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {
                oddsManagementData.tradingStats.priceMovementAnalysis
                  .averageMoveSize
              }
            </div>
            <div className="text-sm text-gray-600">Average Move Size</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {
                oddsManagementData.tradingStats.priceMovementAnalysis
                  .largestMove
              }
            </div>
            <div className="text-sm text-gray-600">Largest Move</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {oddsManagementData.tradingStats.priceMovementAnalysis.mostVolatileMarket.replace(
                "_",
                " "
              )}
            </div>
            <div className="text-sm text-gray-600">Most Volatile Market</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOddsHistory = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          Recent Odds Changes
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Timestamp
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Event
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Market
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Outcome
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Odds
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Volume
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trigger
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {oddsManagementData.oddsHistory.map((change, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {formatTime(change.timestamp)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {filteredEvents.find((e) => e.eventId === change.eventId)
                    ?.event || "Unknown Event"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {change.marketId.replace("_", " ")}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {change.outcomeId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {change.odds}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatCurrency(change.volume)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      change.trigger === "auto_trading"
                        ? "bg-green-100 text-green-800"
                        : change.trigger === "manual_adjustment"
                        ? "bg-blue-100 text-blue-800"
                        : change.trigger === "risk_management"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {change.trigger.replace("_", " ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAutomatedRules = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <BeakerIcon className="h-6 w-6 text-blue-600 mr-3" />
          <div>
            <h3 className="text-lg font-medium text-blue-900">
              Automated Trading Rules
            </h3>
            <p className="text-blue-700">
              Configure automated odds adjustment rules and triggers
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Price Movement Rules
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  High Volume Adjustment
                </div>
                <div className="text-sm text-gray-500">
                  Auto-adjust when volume exceeds threshold
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 text-sm mr-2">Active</span>
                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Margin Protection
                </div>
                <div className="text-sm text-gray-500">
                  Maintain minimum margin thresholds
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 text-sm mr-2">Active</span>
                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Risk Exposure Limits
                </div>
                <div className="text-sm text-gray-500">
                  Suspend markets at exposure limits
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-red-600 text-sm mr-2">Inactive</span>
                <div className="w-8 h-4 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Alert Triggers
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Suspicious Betting Pattern
                </div>
                <div className="text-sm text-gray-500">
                  Alert on unusual betting activity
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 text-sm mr-2">Active</span>
                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Large Price Movement
                </div>
                <div className="text-sm text-gray-500">
                  Alert on significant odds changes
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 text-sm mr-2">Active</span>
                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="font-medium text-gray-900">
                  Market Imbalance
                </div>
                <div className="text-sm text-gray-500">
                  Alert on one-sided betting
                </div>
              </div>
              <div className="flex items-center">
                <span className="text-green-600 text-sm mr-2">Active</span>
                <div className="w-8 h-4 bg-green-500 rounded-full"></div>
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
            <h1 className="text-3xl font-bold text-gray-900">
              Odds Management
            </h1>
            <p className="mt-2 text-gray-600">
              Real-time odds monitoring, adjustment, and risk management
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2">
              <div className="text-sm text-green-600">Auto Trading</div>
              <div className="text-lg font-bold text-green-800">
                {oddsManagementData.riskManagement.autoTradingStatus ===
                "active"
                  ? "Active"
                  : "Inactive"}
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
              <div className="text-sm text-blue-600">Total Events</div>
              <div className="text-lg font-bold text-blue-800">
                {filteredEvents.length}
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

export default OddsManagement;
