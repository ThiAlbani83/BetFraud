import { useState, useEffect } from "react";
import {
  ChevronDownIcon,
  ChevronRightIcon,
  HomeIcon,
  ChartBarIcon,
  UserGroupIcon,
  CogIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
  BellIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

const Sidebar = ({ onNavigate, selectedItem: parentSelectedItem }) => {
  const [expandedMenus, setExpandedMenus] = useState({});
  const [selectedItem, setSelectedItem] = useState(
    parentSelectedItem || "dashboard"
  );

  // Sync with parent selected item
  useEffect(() => {
    if (parentSelectedItem) {
      setSelectedItem(parentSelectedItem);
    }
  }, [parentSelectedItem]);

  const toggleMenu = (menuKey) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const menuItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      icon: HomeIcon,
      href: "#",
    },
    {
      key: "fraud-detection",
      label: "Fraud Detection",
      icon: ShieldCheckIcon,
      children: [
        { key: "real-time", label: "Real-time Monitoring", href: "#" },
        { key: "fraud-analysis", label: "Fraud Analysis", href: "#" },
        { key: "patterns", label: "Pattern Recognition", href: "#" },
        { key: "alerts", label: "Alert Management", href: "#" },
      ],
    },
    {
      key: "betting",
      label: "Betting Management",
      icon: ChartBarIcon,
      children: [
        { key: "active-bets", label: "Active Bets", href: "#" },
        { key: "bet-history", label: "Bet History", href: "#" },
        { key: "odds-management", label: "Odds Management", href: "#" },
        { key: "settlements", label: "Settlements", href: "#" },
      ],
    },
    {
      key: "users",
      label: "User Management",
      icon: UserGroupIcon,
      children: [
        { key: "user-profiles", label: "User Profiles", href: "#" },
        { key: "kyc-verification", label: "KYC Verification", href: "#" },
        { key: "suspended-accounts", label: "Suspended Accounts", href: "#" },
        { key: "vip-users", label: "VIP Users", href: "#" },
      ],
    },
    {
      key: "reports",
      label: "Reports & Analytics",
      icon: DocumentTextIcon,
      children: [
        { key: "fraud-reports", label: "Fraud Reports", href: "#" },
        { key: "financial-reports", label: "Financial Reports", href: "#" },
        { key: "user-behavior", label: "User Behavior", href: "#" },
        { key: "risk-assessment", label: "Risk Assessment", href: "#" },
      ],
    },
    {
      key: "risk-management",
      label: "Risk Management",
      icon: ExclamationTriangleIcon,
      children: [
        { key: "risk-rules", label: "Risk Rules", href: "#" },
        { key: "limits-management", label: "Limits Management", href: "#" },
        { key: "blacklist", label: "Blacklist Management", href: "#" },
        { key: "compliance", label: "Compliance Monitoring", href: "#" },
      ],
    },
    {
      key: "notifications",
      label: "Notifications",
      icon: BellIcon,
      href: "#",
    },
    {
      key: "settings",
      label: "Settings",
      icon: CogIcon,
      children: [
        { key: "system-config", label: "System Configuration", href: "#" },
        { key: "api-settings", label: "API Settings", href: "#" },
        { key: "backup-restore", label: "Backup & Restore", href: "#" },
        { key: "audit-logs", label: "Audit Logs", href: "#" },
      ],
    },
  ];

  const handleItemClick = (key) => {
    setSelectedItem(key);
    if (onNavigate) {
      onNavigate(key);
    }
  };

  const renderMenuItem = (item, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedMenus[item.key];
    const isSelected = selectedItem === item.key;
    const Icon = item.icon;

    return (
      <div key={item.key} className="w-full">
        <div
          className={`
            flex items-center justify-between w-full px-4 py-3 text-left transition-all duration-200
            ${level === 0 ? "text-gray-200" : "text-gray-300 text-sm ml-4"}
            ${
              isSelected
                ? "bg-gradient-to-r from-green-400 to-green-500 text-black font-semibold shadow-lg"
                : "hover:bg-green-900/30 hover:text-green-200"
            }
            ${hasChildren ? "cursor-pointer" : "cursor-pointer"}
            group rounded-lg mx-2 mb-1
          `}
          onClick={() => {
            if (hasChildren) {
              toggleMenu(item.key);
            } else {
              handleItemClick(item.key);
            }
          }}
        >
          <div className="flex items-center space-x-3">
            {Icon && (
              <Icon
                className={`
                  w-5 h-5 
                  ${
                    isSelected
                      ? "text-black"
                      : "text-green-400 group-hover:text-green-300"
                  }
                  transition-colors duration-200
                `}
              />
            )}
            <span className="font-medium">{item.label}</span>
          </div>
          {hasChildren && (
            <div className="flex-shrink-0">
              {isExpanded ? (
                <ChevronDownIcon
                  className={`w-4 h-4 ${
                    isSelected ? "text-black" : "text-green-400"
                  } transition-transform duration-200`}
                />
              ) : (
                <ChevronRightIcon
                  className={`w-4 h-4 ${
                    isSelected ? "text-black" : "text-green-400"
                  } transition-transform duration-200`}
                />
              )}
            </div>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div className="pb-2">
            {item.children.map((child) => (
              <div
                key={child.key}
                className={`
                  flex items-center px-8 py-2 text-sm text-gray-300 cursor-pointer transition-all duration-200
                  ${
                    selectedItem === child.key
                      ? "bg-green-400 text-black font-medium shadow-md"
                      : "hover:bg-green-900/20 hover:text-green-200"
                  }
                  rounded-md mx-4 mb-1
                `}
                onClick={() => handleItemClick(child.key)}
              >
                <div className="w-2 h-2 bg-green-400 rounded-full mr-3 opacity-60"></div>
                {child.label}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="h-screen w-72 bg-gradient-to-b from-gray-900 via-black to-gray-900 shadow-2xl flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-400 to-green-500 p-6 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <ShieldCheckIcon className="w-6 h-6 text-green-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-black">BetFraud</h1>
            <p className="text-black/70 text-sm">Security Control</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 scrollbar-thin scrollbar-thumb-green-600 scrollbar-track-gray-800">
        <div className="space-y-1">
          {menuItems.map((item) => renderMenuItem(item))}
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-700 p-4">
        <div className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-green-900/30 hover:text-green-200 rounded-lg cursor-pointer transition-all duration-200 group">
          <ArrowLeftStartOnRectangleIcon className="w-5 h-5 text-green-400 group-hover:text-green-300" />
          <span className="font-medium">Logout</span>
        </div>
        <div className="mt-3 px-4">
          <div className="text-xs text-gray-500">
            <p>Version 0.0.1</p>
            <p className="text-green-400">System Online</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
