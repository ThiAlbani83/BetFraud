import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import UserProfileOverview from "./components/UserProfileOverview";
import KYCVerification from "./components/KYCVerification";
import SuspendedAccounts from "./components/SuspendedAccounts";
import VIPUsers from "./components/VIPUsers";
import RealTimeMonitoring from "./components/RealTimeMonitoring";
import FraudAnalysis from "./components/FraudAnalysis";
import PatternRecognition from "./components/PatternRecognition";
import AlertManagement from "./components/AlertManagement";
import ActiveBets from "./components/ActiveBets";
import BetHistory from "./components/BetHistory";
import OddsManagement from "./components/OddsManagement";
import Settlements from "./components/Settlements";
import RiskRules from "./components/RiskRules";
import LimitsManagement from "./components/LimitsManagement";
import BlacklistManagement from "./components/BlacklistManagement";
import ComplianceMonitoring from "./components/ComplianceMonitoring";

function App() {
  const [activeView, setActiveView] = useState("dashboard");
  const [sidebarSelection, setSidebarSelection] = useState("dashboard");

  // Handle sidebar navigation
  const handleSidebarNavigation = (selection) => {
    setSidebarSelection(selection);
    setActiveView(selection);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar
        onNavigate={handleSidebarNavigation}
        selectedItem={sidebarSelection}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {activeView === "dashboard" && "Dashboard"}
                {activeView === "user-profiles" && "User Profiles"}
                {activeView === "kyc-verification" && "KYC Verification"}
                {activeView === "suspended-accounts" && "Suspended Accounts"}
                {activeView === "vip-users" && "VIP Users"}
                {activeView === "real-time" && "Real-time Monitoring"}
                {activeView === "fraud-analysis" && "Fraud Analysis"}
                {activeView === "patterns" && "Pattern Recognition"}
                {activeView === "alerts" && "Alert Management"}
                {activeView === "active-bets" && "Active Bets"}
                {activeView === "bet-history" && "Bet History"}
                {activeView === "odds-management" && "Odds Management"}
                {activeView === "settlements" && "Settlements"}
                {activeView === "risk-rules" && "Risk Rules"}
                {activeView === "limits-management" && "Limits Management"}
                {activeView === "blacklist" && "Blacklist Management"}
                {activeView === "compliance" && "Compliance Monitoring"}
                {![
                  "dashboard",
                  "user-profiles",
                  "kyc-verification",
                  "suspended-accounts",
                  "vip-users",
                  "real-time",
                  "fraud-analysis",
                  "patterns",
                  "alerts",
                  "active-bets",
                  "bet-history",
                  "odds-management",
                  "settlements",
                  "risk-rules",
                  "limits-management",
                  "blacklist",
                  "compliance",
                ].includes(activeView) && "BetFraud Control"}
              </h1>
              <p className="text-gray-600 text-sm">
                {activeView === "dashboard" &&
                  "Fraud Detection & Risk Management System"}
                {activeView === "user-profiles" &&
                  "User Profile Overview & Risk Assessment"}
                {activeView === "kyc-verification" &&
                  "Know Your Customer Verification & Compliance"}
                {activeView === "suspended-accounts" &&
                  "Account Suspension Management & Appeals"}
                {activeView === "vip-users" &&
                  "VIP User Management & Loyalty Programs"}
                {activeView === "real-time" &&
                  "Live Fraud Detection & System Monitoring"}
                {activeView === "fraud-analysis" &&
                  "Advanced Analytics & Pattern Recognition"}
                {activeView === "patterns" &&
                  "AI-Powered Fraud Pattern Detection"}
                {activeView === "alerts" &&
                  "Comprehensive Alert Management System"}
                {activeView === "active-bets" &&
                  "Real-time Active Betting Monitoring & Management"}
                {activeView === "bet-history" &&
                  "Historical Betting Analysis & Settlement Tracking"}
                {activeView === "odds-management" &&
                  "Real-time Odds Monitoring, Adjustment & Risk Management"}
                {activeView === "settlements" &&
                  "Event Settlement Management & Dispute Resolution"}
                {activeView === "risk-rules" &&
                  "Risk Rules Configuration & Management System"}
                {activeView === "limits-management" &&
                  "Deposit, Withdrawal & Betting Limits Management"}
                {activeView === "blacklist" &&
                  "User, IP, Device & Payment Method Blacklist Management"}
                {activeView === "compliance" &&
                  "Regulatory Compliance Monitoring & Audit Management"}
                {![
                  "dashboard",
                  "user-profiles",
                  "kyc-verification",
                  "suspended-accounts",
                  "vip-users",
                  "real-time",
                  "fraud-analysis",
                  "patterns",
                  "alerts",
                  "active-bets",
                  "bet-history",
                  "odds-management",
                  "settlements",
                  "risk-rules",
                  "limits-management",
                  "blacklist",
                  "compliance",
                ].includes(activeView) &&
                  "Fraud Detection & Risk Management System"}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                System Active
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full"></div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {activeView === "dashboard" && (
            <div className="max-w-7xl mx-auto">
              {/* Welcome Section */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    Welcome to BetFraud Control System
                  </h2>
                  <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Advanced fraud detection and risk management platform for
                    betting operations. Monitor, analyze, and prevent fraudulent
                    activities in real-time.
                  </p>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Active Monitors</p>
                      <p className="text-2xl font-bold text-gray-900">24</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-red-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Fraud Alerts</p>
                      <p className="text-2xl font-bold text-gray-900">3</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-blue-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 119.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Active Users</p>
                      <p className="text-2xl font-bold text-gray-900">1,847</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-yellow-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 10V3L4 14h7v7l9-11h-7z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm text-gray-600">Risk Score</p>
                      <p className="text-2xl font-bold text-gray-900">Low</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-gray-900">
                        System scan completed successfully
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">2 minutes ago</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-gray-900">
                        Risk assessment updated for user #4521
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      15 minutes ago
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <span className="text-gray-900">
                        Potential fraud detected - Investigation started
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">1 hour ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === "user-profiles" && <UserProfileOverview />}

          {activeView === "kyc-verification" && <KYCVerification />}

          {activeView === "suspended-accounts" && <SuspendedAccounts />}

          {activeView === "vip-users" && <VIPUsers />}

          {activeView === "real-time" && <RealTimeMonitoring />}

          {activeView === "fraud-analysis" && <FraudAnalysis />}

          {activeView === "patterns" && <PatternRecognition />}

          {activeView === "alerts" && <AlertManagement />}

          {activeView === "active-bets" && <ActiveBets />}

          {activeView === "bet-history" && <BetHistory />}

          {activeView === "odds-management" && <OddsManagement />}

          {activeView === "settlements" && <Settlements />}

          {activeView === "risk-rules" && <RiskRules />}

          {activeView === "limits-management" && <LimitsManagement />}

          {activeView === "blacklist" && <BlacklistManagement />}

          {activeView === "compliance" && <ComplianceMonitoring />}

          {![
            "dashboard",
            "user-profiles",
            "kyc-verification",
            "suspended-accounts",
            "vip-users",
            "real-time",
            "fraud-analysis",
            "patterns",
            "alerts",
            "active-bets",
            "bet-history",
            "odds-management",
            "settlements",
            "risk-rules",
            "limits-management",
            "blacklist",
            "compliance",
          ].includes(activeView) && (
            <div className="max-w-7xl mx-auto">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Feature Coming Soon
                </h2>
                <p className="text-gray-600">
                  This feature is currently under development.
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
