import React, { useState, useMemo } from "react";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  UserCircleIcon,
  CurrencyDollarIcon,
  TrophyIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  PhoneIcon,
  EnvelopeIcon,
  StarIcon,
  ChartBarIcon,
  BanknotesIcon,
  CreditCardIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";
import {
  vipUsers,
  vipTiers,
  vipManagers,
  vipStats,
  vipBenefitsCatalog,
} from "../utils/fakeData";

const VIPUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [managerFilter, setManagerFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const filteredUsers = useMemo(() => {
    return vipUsers.filter((user) => {
      const matchesSearch =
        user.userId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.dedicatedManager.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || user.status === statusFilter;
      const matchesTier = tierFilter === "all" || user.vipLevel === tierFilter;
      const matchesManager =
        managerFilter === "all" || user.dedicatedManager === managerFilter;

      return matchesSearch && matchesStatus && matchesTier && matchesManager;
    });
  }, [searchTerm, statusFilter, tierFilter, managerFilter]);

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-600 bg-green-100";
      case "inactive":
        return "text-gray-600 bg-gray-100";
      case "under_review":
        return "text-yellow-600 bg-yellow-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getTierColor = (tier) => {
    const tierInfo = vipTiers.find((t) => t.level === tier);
    return tierInfo ? tierInfo.color : "#666666";
  };

  const getTierName = (tier) => {
    const tierInfo = vipTiers.find((t) => t.level === tier);
    return tierInfo ? tierInfo.name : tier;
  };

  const getManagerName = (managerId) => {
    const manager = vipManagers.find((m) => m.id === managerId);
    return manager ? manager.name : managerId;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(amount);
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("pt-BR").format(new Date(date));
  };

  const renderUserDetails = () => {
    if (!selectedUser) return null;

    const tierInfo = vipTiers.find((t) => t.level === selectedUser.vipLevel);
    const managerInfo = vipManagers.find(
      (m) => m.id === selectedUser.dedicatedManager
    );

    return (
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <UserCircleIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedUser.userId}
              </h2>
              <div className="flex items-center space-x-3 mt-1">
                <span
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: getTierColor(selectedUser.vipLevel) + "20",
                    color: getTierColor(selectedUser.vipLevel),
                  }}
                >
                  <TrophyIcon className="w-4 h-4 inline mr-1" />
                  {getTierName(selectedUser.vipLevel)}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    selectedUser.status
                  )}`}
                >
                  {selectedUser.status === "active"
                    ? "Active"
                    : selectedUser.status === "inactive"
                    ? "Inactive"
                    : "Under Review"}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedUser(null)}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8">
            {[
              { id: "overview", name: "Overview", icon: ChartBarIcon },
              { id: "activity", name: "Activity", icon: ClockIcon },
              { id: "benefits", name: "Benefits", icon: StarIcon },
              { id: "manager", name: "Manager", icon: UserCircleIcon },
              { id: "risk", name: "Risk", icon: ExclamationTriangleIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Total Lifetime Value</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(selectedUser.totalLifetimeValue)}
                  </p>
                </div>
                <BanknotesIcon className="w-8 h-8 text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Monthly Volume</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(selectedUser.monthlyVolume)}
                  </p>
                </div>
                <ChartBarIcon className="w-8 h-8 text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">Average Bet</p>
                  <p className="text-2xl font-bold">
                    {formatCurrency(selectedUser.averageBetSize)}
                  </p>
                </div>
                <CreditCardIcon className="w-8 h-8 text-purple-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">VIP Since</p>
                  <p className="text-2xl font-bold">
                    {formatDate(selectedUser.vipSince)}
                  </p>
                </div>
                <CalendarIcon className="w-8 h-8 text-orange-200" />
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-4 bg-gray-50 rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-4">Current Limits</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Daily Deposit</p>
                  <p className="font-semibold">
                    {formatCurrency(selectedUser.limits.dailyDeposit)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Daily Withdrawal</p>
                  <p className="font-semibold">
                    {formatCurrency(selectedUser.limits.dailyWithdrawal)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Monthly Withdrawal</p>
                  <p className="font-semibold">
                    {formatCurrency(selectedUser.limits.monthlyWithdrawal)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Max Bet Size</p>
                  <p className="font-semibold">
                    {formatCurrency(selectedUser.limits.maxBetSize)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "activity" && (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-semibold mb-4">Recent Activity</h4>
              <div className="space-y-3">
                {selectedUser.recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          activity.type === "deposit"
                            ? "bg-green-500"
                            : activity.type === "withdrawal"
                            ? "bg-blue-500"
                            : activity.type === "big_win"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      />
                      <div>
                        <p className="font-medium">
                          {activity.type === "deposit"
                            ? "Deposit"
                            : activity.type === "withdrawal"
                            ? "Withdrawal"
                            : activity.type === "big_win"
                            ? "Big Win"
                            : activity.description}
                        </p>
                        <p className="text-sm text-gray-600">
                          {formatDate(activity.date)}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {activity.amount && (
                        <p className="font-semibold">
                          {formatCurrency(activity.amount)}
                        </p>
                      )}
                      {activity.status && (
                        <p
                          className={`text-sm ${
                            activity.status === "processed"
                              ? "text-green-600"
                              : activity.status === "pending_review"
                              ? "text-yellow-600"
                              : "text-gray-600"
                          }`}
                        >
                          {activity.status === "processed"
                            ? "Processed"
                            : activity.status === "pending_review"
                            ? "Under Review"
                            : activity.status}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Active Bonuses</h4>
              <div className="space-y-3">
                {selectedUser.bonusActivity.map((bonus, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">
                        {bonus.type.replace(/_/g, " ")}
                      </p>
                      <span
                        className={`px-2 py-1 rounded text-sm ${
                          bonus.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : bonus.status === "active"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {bonus.status === "completed"
                          ? "Completed"
                          : bonus.status === "active"
                          ? "Active"
                          : bonus.status === "pending"
                          ? "Pending"
                          : "Unused"}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Amount</p>
                        <p className="font-semibold">
                          {formatCurrency(bonus.amount)}
                        </p>
                      </div>
                      {bonus.wageringRequirement && (
                        <div>
                          <p className="text-gray-600">Wagering Requirement</p>
                          <p className="font-semibold">
                            {formatCurrency(bonus.wageringRequirement)}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "benefits" && (
          <div>
            <h4 className="text-lg font-semibold mb-4">VIP Benefits</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vipBenefitsCatalog.map((benefit) => (
                <div key={benefit.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">{benefit.name}</p>
                    {selectedUser.vipBenefits[benefit.id] ? (
                      <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-gray-300" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "manager" && managerInfo && (
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-4">VIP Manager</h4>
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-indigo-500 rounded-full flex items-center justify-center">
                <UserCircleIcon className="w-10 h-10 text-white" />
              </div>
              <div>
                <h5 className="text-xl font-semibold">{managerInfo.name}</h5>
                <p className="text-gray-600">{managerInfo.role}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <div className="flex items-center space-x-1">
                    <StarIcon className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm">
                      {managerInfo.satisfactionRating}/5.0
                    </span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {managerInfo.experience}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h6 className="font-medium mb-2">Specialization</h6>
                <div className="flex flex-wrap gap-2">
                  {managerInfo.specialization.map((tier) => (
                    <span
                      key={tier}
                      className="px-2 py-1 rounded text-sm"
                      style={{
                        backgroundColor: getTierColor(tier) + "20",
                        color: getTierColor(tier),
                      }}
                    >
                      {getTierName(tier)}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h6 className="font-medium mb-2">Languages</h6>
                <p className="text-gray-600">
                  {managerInfo.languages.join(", ")}
                </p>
              </div>

              <div>
                <h6 className="font-medium mb-2">Active Clients</h6>
                <p className="text-gray-600">
                  {managerInfo.clientCount} clients
                </p>
              </div>

              <div>
                <h6 className="font-medium mb-2">Average Client Value</h6>
                <p className="text-gray-600">
                  {formatCurrency(managerInfo.averageClientValue)}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h6 className="font-medium mb-3">Recent Communications</h6>
              <div className="space-y-3">
                {selectedUser.communication.map((comm, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      {comm.type === "manager_call" ? (
                        <PhoneIcon className="w-5 h-5 text-blue-500" />
                      ) : (
                        <EnvelopeIcon className="w-5 h-5 text-green-500" />
                      )}
                      <div>
                        <p className="font-medium">{comm.subject}</p>
                        <p className="text-sm text-gray-600">
                          {formatDate(comm.date)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded text-sm ${
                        comm.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : comm.status === "scheduled"
                          ? "bg-blue-100 text-blue-800"
                          : comm.status === "opened"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {comm.status === "completed"
                        ? "Completed"
                        : comm.status === "scheduled"
                        ? "Scheduled"
                        : comm.status === "opened"
                        ? "Opened"
                        : comm.status === "accepted"
                        ? "Accepted"
                        : "No Answer"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "risk" && (
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold mb-4">Risk Profile</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div
                  className={`w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center ${
                    selectedUser.riskProfile.riskScore <= 25
                      ? "bg-green-100"
                      : selectedUser.riskProfile.riskScore <= 50
                      ? "bg-yellow-100"
                      : "bg-red-100"
                  }`}
                >
                  <span
                    className={`text-2xl font-bold ${
                      selectedUser.riskProfile.riskScore <= 25
                        ? "text-green-600"
                        : selectedUser.riskProfile.riskScore <= 50
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {selectedUser.riskProfile.riskScore}
                  </span>
                </div>
                <p className="font-medium">Risk Score</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center bg-blue-100">
                  <span className="text-2xl font-bold text-blue-600">
                    {selectedUser.riskProfile.trustLevel === "very_high"
                      ? "A+"
                      : selectedUser.riskProfile.trustLevel === "high"
                      ? "A"
                      : selectedUser.riskProfile.trustLevel === "medium"
                      ? "B"
                      : "C"}
                  </span>
                </div>
                <p className="font-medium">Trust Level</p>
              </div>

              <div className="text-center">
                <div
                  className={`w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center ${
                    selectedUser.riskProfile.complianceStatus === "verified"
                      ? "bg-green-100"
                      : "bg-yellow-100"
                  }`}
                >
                  {selectedUser.riskProfile.complianceStatus === "verified" ? (
                    <CheckCircleIcon className="w-8 h-8 text-green-600" />
                  ) : (
                    <ClockIcon className="w-8 h-8 text-yellow-600" />
                  )}
                </div>
                <p className="font-medium">Compliance Status</p>
              </div>
            </div>

            {selectedUser.riskProfile.redFlags.length > 0 && (
              <div className="mb-6">
                <h5 className="font-medium mb-3 text-red-600">Risk Alerts</h5>
                <div className="space-y-3">
                  {selectedUser.riskProfile.redFlags.map((flag, index) => (
                    <div
                      key={index}
                      className="p-3 bg-red-50 rounded-lg border border-red-200"
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
                        <span className="font-medium text-red-700">
                          {flag.type.replace(/_/g, " ")}
                        </span>
                        <span
                          className={`px-2 py-1 rounded text-xs ${
                            flag.severity === "high"
                              ? "bg-red-100 text-red-800"
                              : flag.severity === "medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {flag.severity === "high"
                            ? "High"
                            : flag.severity === "medium"
                            ? "Medium"
                            : "Low"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700">
                        {flag.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(flag.date)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Last Review</p>
                <p className="font-semibold">
                  {formatDate(selectedUser.riskProfile.lastReview)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Next Review</p>
                <p className="font-semibold">
                  {formatDate(selectedUser.riskProfile.nextReview)}
                </p>
              </div>
            </div>

            {selectedUser.notes && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h5 className="font-medium mb-2">Notes</h5>
                <p className="text-gray-700">{selectedUser.notes}</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">VIP Users</h1>
        <p className="text-gray-600">
          Complete VIP user management and loyalty programs
        </p>
      </div>

      {/* VIP Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Total VIPs</p>
              <p className="text-3xl font-bold">{vipStats.totalVipUsers}</p>
            </div>
            <TrophyIcon className="w-12 h-12 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total Lifetime Value</p>
              <p className="text-3xl font-bold">
                {formatCurrency(vipStats.totalLifetimeValue)}
              </p>
            </div>
            <BanknotesIcon className="w-12 h-12 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Monthly Revenue</p>
              <p className="text-3xl font-bold">
                {formatCurrency(vipStats.monthlyRevenue)}
              </p>
            </div>
            <ChartBarIcon className="w-12 h-12 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100">Retention Rate</p>
              <p className="text-3xl font-bold">{vipStats.retentionRate}%</p>
            </div>
            <StarIcon className="w-12 h-12 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="under_review">Under Review</option>
          </select>

          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
          >
            <option value="all">All Tiers</option>
            <option value="silver">Silver</option>
            <option value="gold">Gold</option>
            <option value="platinum">Platinum</option>
            <option value="diamond">Diamond</option>
          </select>

          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={managerFilter}
            onChange={(e) => setManagerFilter(e.target.value)}
          >
            <option value="all">All Managers</option>
            {vipManagers.map((manager) => (
              <option key={manager.id} value={manager.id}>
                {manager.name}
              </option>
            ))}
          </select>

          <div className="flex items-center text-sm text-gray-600">
            <FunnelIcon className="w-4 h-4 mr-2" />
            {filteredUsers.length} users found
          </div>
        </div>
      </div>

      {/* User Details */}
      {renderUserDetails()}

      {/* Users List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  VIP Tier
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lifetime Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Monthly Volume
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manager
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-3">
                        <UserCircleIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {user.userId}
                        </div>
                        <div className="text-sm text-gray-500">
                          VIP since {formatDate(user.vipSince)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className="px-3 py-1 rounded-full text-sm font-medium"
                      style={{
                        backgroundColor: getTierColor(user.vipLevel) + "20",
                        color: getTierColor(user.vipLevel),
                      }}
                    >
                      <TrophyIcon className="w-4 h-4 inline mr-1" />
                      {getTierName(user.vipLevel)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        user.status
                      )}`}
                    >
                      {user.status === "active"
                        ? "Active"
                        : user.status === "inactive"
                        ? "Inactive"
                        : "Under Review"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(user.totalLifetimeValue)}
                    </div>
                    <div className="text-sm text-gray-500">
                      Avg: {formatCurrency(user.averageBetSize)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatCurrency(user.monthlyVolume)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {getManagerName(user.dedicatedManager)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="text-indigo-600 hover:text-indigo-900 mr-4"
                    >
                      View Details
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
};

export default VIPUsers;
