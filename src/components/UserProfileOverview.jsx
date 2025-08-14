import { useState } from "react";
import { userProfiles } from "../utils/fakeData";
import {
  UserIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
  CalendarIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  FlagIcon,
  ClockIcon,
  MapPinIcon,
  CreditCardIcon,
  BanknotesIcon,
} from "@heroicons/react/24/outline";

const UserProfileOverview = () => {
  const [selectedUser, setSelectedUser] = useState(userProfiles[0]);
  const [searchTerm, setSearchTerm] = useState("");

  // Filter users based on search term
  const filteredUsers = userProfiles.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get risk score color
  const getRiskScoreColor = (score) => {
    if (score < 30) return "text-green-600 bg-green-100";
    if (score < 70) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-600 bg-green-100";
      case "flagged":
        return "text-yellow-600 bg-yellow-100";
      case "restricted":
        return "text-orange-600 bg-orange-100";
      case "frozen":
        return "text-blue-600 bg-blue-100";
      case "banned":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  // Get KYC status icon
  const getKYCIcon = (status) => {
    switch (status) {
      case "verified":
        return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
      case "pending":
        return <ClockIcon className="w-5 h-5 text-yellow-600" />;
      case "rejected":
        return <XCircleIcon className="w-5 h-5 text-red-600" />;
      default:
        return <ExclamationTriangleIcon className="w-5 h-5 text-gray-600" />;
    }
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("pt-BR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <UserIcon className="w-8 h-8 text-green-600 mr-3" />
              User Profile Overview
            </h1>
            <p className="text-gray-600 mt-1">
              Quick access to key user information for faster risk assessment
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Total Users</div>
            <div className="text-2xl font-bold text-gray-900">
              {userProfiles.length}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* User List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                User List
              </h3>
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="max-h-96 overflow-y-auto">
              {filteredUsers.map((user) => (
                <div
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                    selectedUser.id === user.id
                      ? "bg-green-50 border-l-4 border-l-green-500"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">
                        {user.username}
                      </div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                      <div className="text-xs text-gray-400 mt-1">
                        ID: {user.id}
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getRiskScoreColor(
                          user.riskScore
                        )}`}
                      >
                        Risk: {user.riskScore}
                      </div>
                      <div
                        className={`inline-flex px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(
                          user.accountStatus
                        )}`}
                      >
                        {user.accountStatus}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* User Details */}
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {/* Basic Information Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <UserIcon className="w-5 h-5 text-green-600 mr-2" />
                Basic Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <div className="text-lg font-semibold text-gray-900">
                    {selectedUser.username}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="text-gray-900">{selectedUser.email}</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <div className="text-gray-900">
                    {selectedUser.personalInfo.firstName}{" "}
                    {selectedUser.personalInfo.lastName}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <div className="text-gray-900">
                    {selectedUser.personalInfo.phone}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Registration Date
                  </label>
                  <div className="text-gray-900 flex items-center">
                    <CalendarIcon className="w-4 h-4 text-gray-500 mr-1" />
                    {formatDate(selectedUser.registrationDate)}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    User ID
                  </label>
                  <div className="text-gray-900 font-mono text-sm">
                    {selectedUser.id}
                  </div>
                </div>
              </div>
            </div>

            {/* KYC & Risk Status Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <ShieldCheckIcon className="w-5 h-5 text-green-600 mr-2" />
                KYC & Risk Status
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    KYC Status
                  </label>
                  <div className="flex items-center">
                    {getKYCIcon(selectedUser.kycStatus)}
                    <span
                      className={`ml-2 px-3 py-1 rounded-full text-sm font-medium ${
                        selectedUser.kycStatus === "verified"
                          ? "text-green-700 bg-green-100"
                          : selectedUser.kycStatus === "pending"
                          ? "text-yellow-700 bg-yellow-100"
                          : "text-red-700 bg-red-100"
                      }`}
                    >
                      {selectedUser.kycStatus}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Risk Score
                  </label>
                  <div className="flex items-center">
                    <div
                      className={`text-2xl font-bold ${
                        getRiskScoreColor(selectedUser.riskScore).split(" ")[0]
                      }`}
                    >
                      {selectedUser.riskScore}
                    </div>
                    <div className="ml-2 text-sm text-gray-600">/100</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full ${
                        selectedUser.riskScore < 30
                          ? "bg-green-500"
                          : selectedUser.riskScore < 70
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                      style={{ width: `${selectedUser.riskScore}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Status
                  </label>
                  <div
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      selectedUser.accountStatus
                    )}`}
                  >
                    {selectedUser.accountStatus}
                  </div>
                </div>
              </div>
            </div>

            {/* Device & Location Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <DevicePhoneMobileIcon className="w-5 h-5 text-green-600 mr-2" />
                Device & Location Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Device Fingerprint
                  </label>
                  <div className="text-gray-900 font-mono text-sm bg-gray-50 p-2 rounded">
                    {selectedUser.deviceFingerprint}
                  </div>
                  <div className="mt-2 text-sm text-gray-600">
                    <div>
                      Resolution: {selectedUser.deviceInfo.screenResolution}
                    </div>
                    <div>Timezone: {selectedUser.deviceInfo.timezone}</div>
                    <div>Language: {selectedUser.deviceInfo.language}</div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Recent IP History
                  </label>
                  <div className="space-y-2">
                    {selectedUser.ipHistory.slice(-3).map((ip, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 p-2 rounded"
                      >
                        <div>
                          <div className="font-mono text-sm">{ip.ip}</div>
                          <div className="text-xs text-gray-600 flex items-center">
                            <MapPinIcon className="w-3 h-3 mr-1" />
                            {ip.location.city}, {ip.location.country}
                          </div>
                        </div>
                        <div className="text-right">
                          {ip.isVPN && (
                            <span className="inline-flex px-2 py-1 rounded-full text-xs font-medium text-red-700 bg-red-100">
                              VPN
                            </span>
                          )}
                          <div className="text-xs text-gray-500 mt-1">
                            {new Date(ip.timestamp).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <BanknotesIcon className="w-5 h-5 text-green-600 mr-2" />
                Financial Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Deposits
                  </label>
                  <div className="text-2xl font-bold text-green-600">
                    R${" "}
                    {selectedUser.deposits
                      .reduce((sum, dep) => sum + dep.amount, 0)
                      .toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    {selectedUser.deposits.length} transactions
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Withdrawals
                  </label>
                  <div className="text-2xl font-bold text-blue-600">
                    R${" "}
                    {selectedUser.withdrawals
                      .reduce((sum, wit) => sum + wit.amount, 0)
                      .toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    {selectedUser.withdrawals.length} transactions
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Net Balance
                  </label>
                  <div className="text-2xl font-bold text-gray-900">
                    R${" "}
                    {(
                      selectedUser.deposits.reduce(
                        (sum, dep) => sum + dep.amount,
                        0
                      ) -
                      selectedUser.withdrawals.reduce(
                        (sum, wit) => sum + wit.amount,
                        0
                      )
                    ).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Red Flags & Alerts */}
            {selectedUser.redFlags.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <ExclamationTriangleIcon className="w-5 h-5 text-red-600 mr-2" />
                  Red Flags & Alerts
                </h3>
                <div className="space-y-3">
                  {selectedUser.redFlags.map((flag, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between bg-red-50 p-3 rounded-lg"
                    >
                      <div className="flex items-center">
                        <FlagIcon className="w-4 h-4 text-red-600 mr-2" />
                        <div>
                          <div className="font-medium text-red-900">
                            {flag.type.replace("_", " ").toUpperCase()}
                          </div>
                          <div className="text-sm text-red-700">
                            Severity: {flag.severity}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-red-600">
                        {new Date(flag.timestamp).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileOverview;
