import React, { useState } from 'react';
import {
  Menu,
  Bell,
  Building2,
  ChevronDown,
  LogOut,
  SlidersHorizontal,
  ShieldCheck,
  User,
  Check,
  Sparkles
} from 'lucide-react';

export default function Navbar({
  pageTitle = 'Dashboard',
  userSession,
  activeWorkspace,
  onToggleMobileSidebar,
  onLogout,
  onSwitchWorkspace
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const sampleNotifications = [
    {
      id: 1,
      title: 'New Admission Application',
      desc: 'Rohit Verma submitted application for B.Tech Computer Engineering',
      time: '12m ago',
      unread: true,
    },
    {
      id: 2,
      title: 'Attendance Discrepancy Alert',
      desc: 'Semester V attendance recorded below 75% for 3 students',
      time: '1h ago',
      unread: true,
    },
    {
      id: 3,
      title: 'Examination Schedule Published',
      desc: 'Mid-term schedule for Autumn 2026 is now live',
      time: '3h ago',
      unread: false,
    },
  ];

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      
      {/* Left Area: Mobile Trigger & Page Title */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          className="p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2">
          <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
            {pageTitle}
          </h1>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            <Sparkles className="w-3 h-3 text-blue-600" />
            <span>Academic Term 2026-27</span>
          </span>
        </div>
      </div>

      {/* Right Area: Workspace Context, Notifications & User Profile */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        
        {/* Active Workspace Badge (Desktop) */}
        <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
          <Building2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
          <div className="flex items-center space-x-1.5">
            <span className="font-bold text-slate-800">
              Flora Institute of Technology, Pune
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600 font-medium truncate max-w-[140px]">
              {activeWorkspace?.department || 'Computer Engineering'}
            </span>
          </div>
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowUserMenu(false);
            }}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 hover:bg-slate-100 relative transition-colors cursor-pointer"
            aria-label="View notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 py-3 z-50 animate-fadeIn">
              <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Administrative Alerts</span>
                <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
                  2 New
                </span>
              </div>
              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
                {sampleNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 hover:bg-slate-50 transition-colors text-xs ${
                      n.unread ? 'bg-blue-50/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-slate-800">{n.title}</span>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">{n.desc}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 pt-2 border-t border-slate-100 text-center">
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  Close Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2.5 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
              {userSession?.identifier ? userSession.identifier.slice(0, 2).toUpperCase() : 'AD'}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-800 leading-tight">
                {userSession?.fullName || userSession?.identifier || 'System Admin'}
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                {userSession?.accountType || 'Administrator'}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 animate-fadeIn">
              <div className="px-3 py-2 border-b border-slate-100 mb-1">
                <div className="text-xs font-bold text-slate-900 truncate">
                  {userSession?.fullName || userSession?.identifier || 'CAS Administrator'}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  {userSession?.email || 'admin@florainstitute.edu.in'}
                </div>
                <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  <ShieldCheck className="w-3 h-3 text-blue-600" />
                  <span>Verified Institutional Access</span>
                </span>
              </div>

              {onSwitchWorkspace && (
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onSwitchWorkspace();
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer text-left"
                >
                  <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                  <span>Switch Workspace</span>
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                  className="w-full flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer text-left mt-1"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out / Logout</span>
                </button>
              )}
            </div>
          )}
        </div>

      </div>

    </header>
  );
}
