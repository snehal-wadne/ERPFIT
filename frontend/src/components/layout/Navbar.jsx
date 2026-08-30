import React, { useState, useEffect, useRef } from 'react';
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
  Sparkles,
  Search,
  Plus,
  X,
  FileSpreadsheet,
  CalendarCheck2,
  GraduationCap,
  Wallet,
  Megaphone
} from 'lucide-react';

export default function Navbar({
  pageTitle = 'Dashboard',
  userSession,
  activeWorkspace,
  onToggleMobileSidebar,
  onLogout,
  onSwitchWorkspace,
  onSelectModule,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef(null);
  const userRef = useRef(null);
  const quickRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
      if (userRef.current && !userRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
      if (quickRef.current && !quickRef.current.contains(e.target)) {
        setShowQuickActions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sampleNotifications = [
    {
      id: 1,
      title: 'New Admission Application',
      desc: 'Rohit Verma submitted application for B.Tech Computer Engineering (Merit: 94.2%)',
      time: '12m ago',
      category: 'Admission',
      unread: true,
    },
    {
      id: 2,
      title: 'Attendance Discrepancy Alert',
      desc: 'Semester V attendance recorded below 75% for 3 students in Data Structures',
      time: '1h ago',
      category: 'Academic',
      unread: true,
    },
    {
      id: 3,
      title: 'Examination Schedule Published',
      desc: 'Mid-term Autonomous Examination datesheet released by Exam Cell',
      time: '3h ago',
      category: 'Exam',
      unread: false,
    },
    {
      id: 4,
      title: 'Fee Installment Cleared',
      desc: 'Receipt #FIT-2026-9021 confirmed for ₹45,000 via Net Banking',
      time: '5h ago',
      category: 'Finance',
      unread: false,
    },
  ];

  const quickActions = [
    {
      label: 'Mark Daily Attendance',
      desc: 'Class & lecture-wise attendance',
      icon: CalendarCheck2,
      action: () => onSelectModule && onSelectModule('attendance', 'Attendance Portal'),
    },
    {
      label: 'New Student Admission',
      desc: 'Enroll candidate into semester',
      icon: GraduationCap,
      action: () => onSelectModule && onSelectModule('admissions', 'Admissions'),
    },
    {
      label: 'Issue Fee Receipt',
      desc: 'Record term tuition payment',
      icon: Wallet,
      action: () => onSelectModule && onSelectModule('fees', 'Fee & Accounts'),
    },
    {
      label: 'Publish Notice',
      desc: 'Broadcast administrative memo',
      icon: Megaphone,
      action: () => onSelectModule && onSelectModule('notices', 'Notice Board'),
    },
  ];

  return (
    <>
      <header className="h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-30 px-3 sm:px-6 lg:px-8 flex items-center justify-between shadow-2xs">
        
        {/* Left Area: Mobile Trigger & Page Title */}
        <div className="flex items-center space-x-2.5 sm:space-x-4 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden cursor-pointer transition-colors flex-shrink-0"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 min-w-0">
            <h1 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight truncate">
              {pageTitle}
            </h1>
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/80 flex-shrink-0">
              <Sparkles className="w-3 h-3 text-blue-600" />
              <span>AY {activeWorkspace?.academicYear || '2026-27'}</span>
            </span>
          </div>
        </div>

        {/* Center / Global Search (Desktop) */}
        <div className="hidden lg:flex items-center flex-1 max-w-md mx-6">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              onClick={() => setShowSearchModal(true)}
              readOnly
              placeholder="Search Student PRN, Roll No, Faculty ID, Course Code..."
              className="w-full pl-10 pr-12 py-2 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs text-slate-800 placeholder-slate-400 rounded-xl border border-transparent focus:border-blue-500 cursor-pointer transition-all"
            />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 shadow-2xs">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Right Area: Workspace Context, Quick Action, Notifications & User Profile */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          
          {/* Mobile Search Trigger Button */}
          <button
            type="button"
            onClick={() => setShowSearchModal(true)}
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden cursor-pointer transition-colors"
            aria-label="Search CAS"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Quick Action Button (Dropdown) */}
          <div className="relative" ref={quickRef}>
            <button
              type="button"
              onClick={() => {
                setShowQuickActions(!showQuickActions);
                setShowNotifications(false);
                setShowUserMenu(false);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-100/80 border border-blue-200 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-blue-600" />
              <span>Quick Action</span>
            </button>

            {showQuickActions && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2 z-50 animate-fadeIn">
                <div className="px-3.5 py-1.5 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Campus Fast-Track
                </div>
                <div className="p-1 space-y-1">
                  {quickActions.map((qa, idx) => {
                    const Icon = qa.icon;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setShowQuickActions(false);
                          qa.action();
                        }}
                        className="w-full flex items-start space-x-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left cursor-pointer group"
                      >
                        <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-800">{qa.label}</div>
                          <div className="text-[10px] text-slate-500">{qa.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
                setShowQuickActions(false);
              }}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative transition-colors cursor-pointer"
              aria-label="View notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200/90 py-3 z-50 animate-fadeIn">
                <div className="px-4 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-slate-800">Administrative Alerts</span>
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                      2 Unread
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowNotifications(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                  {sampleNotifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3.5 hover:bg-slate-50 transition-colors text-xs cursor-pointer ${
                        n.unread ? 'bg-blue-50/40' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                          {n.unread && <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                          {n.title}
                        </span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.time}</span>
                      </div>
                      <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">{n.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="px-4 pt-2 border-t border-slate-100 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNotifications(false);
                      if (onSelectModule) onSelectModule('notices', 'Notice Board');
                    }}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
                  >
                    View All Institutional Broadcasts →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative" ref={userRef}>
            <button
              type="button"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
                setShowQuickActions(false);
              }}
              className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer select-none"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                {userSession?.identifier ? userSession.identifier.slice(0, 2).toUpperCase() : 'AD'}
              </div>
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-bold text-slate-800 leading-tight truncate max-w-[120px]">
                  {userSession?.fullName || userSession?.identifier || 'System Admin'}
                </span>
                <span className="text-[10px] text-slate-400 font-medium truncate max-w-[120px]">
                  {userSession?.accountType || 'CAS Administrator'}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-68 sm:w-72 bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2 z-50 animate-fadeIn">
                <div className="px-3 py-2.5 border-b border-slate-100 mb-1">
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {userSession?.fullName || userSession?.identifier || 'CAS Administrator'}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate">
                    {userSession?.email || 'admin@florainstitute.edu.in'}
                  </div>
                  <div className="flex items-center gap-1 mt-1.5 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                    <span className="truncate">Verified Institutional Access (CAS)</span>
                  </div>
                </div>

                <div className="px-3 py-1.5 text-[11px] text-slate-500 bg-slate-50 rounded-xl mb-1 border border-slate-100">
                  <div className="font-semibold text-slate-700">Department:</div>
                  <div className="text-xs font-bold text-blue-700 truncate">
                    {activeWorkspace?.department || 'Computer Engineering'}
                  </div>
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
                    <span>Switch Campus / Workspace</span>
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

      {/* Global Search Modal Overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24 animate-fadeIn">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-4 border-b border-slate-200 flex items-center space-x-3 bg-slate-50/70">
              <Search className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Student Name, PRN (e.g. FIT202604), Roll No, Course Code..."
                autoFocus
                className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
              />
              <button
                type="button"
                onClick={() => setShowSearchModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-4">
              <div>
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Quick Navigation Shortcuts
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchModal(false);
                      if (onSelectModule) onSelectModule('students', 'Student Directory');
                    }}
                    className="p-3 rounded-2xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-all text-left flex items-center space-x-3 cursor-pointer group"
                  >
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700">
                        Student Master Database
                      </div>
                      <div className="text-[10px] text-slate-500">2,845 Enrolled Students</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchModal(false);
                      if (onSelectModule) onSelectModule('attendance', 'Attendance Portal');
                    }}
                    className="p-3 rounded-2xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 transition-all text-left flex items-center space-x-3 cursor-pointer group"
                  >
                    <CalendarCheck2 className="w-5 h-5 text-emerald-600" />
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-emerald-700">
                        Daily Attendance Registry
                      </div>
                      <div className="text-[10px] text-slate-500">Live lecture verification</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchModal(false);
                      if (onSelectModule) onSelectModule('fees', 'Fee & Accounts');
                    }}
                    className="p-3 rounded-2xl border border-slate-200 hover:border-purple-400 hover:bg-purple-50/50 transition-all text-left flex items-center space-x-3 cursor-pointer group"
                  >
                    <Wallet className="w-5 h-5 text-purple-600" />
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-purple-700">
                        Fee & Accounts Ledger
                      </div>
                      <div className="text-[10px] text-slate-500">Receipts & term dues</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowSearchModal(false);
                      if (onSelectModule) onSelectModule('examination', 'Examinations & Marks');
                    }}
                    className="p-3 rounded-2xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 transition-all text-left flex items-center space-x-3 cursor-pointer group"
                  >
                    <FileSpreadsheet className="w-5 h-5 text-amber-600" />
                    <div>
                      <div className="text-xs font-bold text-slate-800 group-hover:text-amber-700">
                        Examination Cell & Results
                      </div>
                      <div className="text-[10px] text-slate-500">Timetable & Hall tickets</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-100">
                Tip: Press <kbd className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-600 font-mono">ESC</kbd> to exit search
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
