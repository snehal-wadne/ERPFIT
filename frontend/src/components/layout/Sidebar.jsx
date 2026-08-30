import React, { useState } from 'react';
import {
  LayoutDashboard,
  UserPlus,
  GraduationCap,
  CalendarCheck2,
  FileSpreadsheet,
  Wallet,
  BookOpen,
  Home,
  Bus,
  Users2,
  Clock,
  Megaphone,
  BarChart3,
  Shield,
  Cpu,
  X,
  ChevronRight,
  Search,
  Building2,
  Award
} from 'lucide-react';

export const navigationItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    badge: null,
    category: 'Core',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'hr', 'accounts', 'exam_cell', 'librarian', 'student', 'parent'],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    icon: UserPlus,
    badge: 'New',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    category: 'Academic',
    roles: ['org_head', 'super_admin', 'admin'],
  },
  {
    id: 'students',
    label: 'Student Directory',
    icon: GraduationCap,
    badge: '2,845',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200',
    category: 'Academic',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty'],
  },
  {
    id: 'attendance',
    label: 'Attendance Portal',
    icon: CalendarCheck2,
    badge: '94.2%',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    category: 'Academic',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student', 'parent'],
  },
  {
    id: 'examination',
    label: 'Examinations & Marks',
    icon: FileSpreadsheet,
    badge: 'Mid-Term',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    category: 'Academic',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'exam_cell', 'faculty', 'student'],
  },
  {
    id: 'fees',
    label: 'Fee & Accounts',
    icon: Wallet,
    badge: 'Active',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    category: 'Financial',
    roles: ['org_head', 'super_admin', 'admin', 'accounts', 'student', 'parent'],
  },
  {
    id: 'timetable',
    label: 'Timetable & Class',
    icon: Clock,
    badge: null,
    category: 'Academic',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student'],
  },
  {
    id: 'notices',
    label: 'Notice Board',
    icon: Megaphone,
    badge: '3 New',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    category: 'Campus',
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student', 'parent'],
  },
  {
    id: 'library',
    label: 'Central Library',
    icon: BookOpen,
    badge: 'RFID',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    category: 'Campus',
    roles: ['org_head', 'super_admin', 'admin', 'librarian', 'faculty', 'student'],
  },
  {
    id: 'hr_payroll',
    label: 'HR & Staff Registry',
    icon: Users2,
    badge: null,
    category: 'Administrative',
    roles: ['org_head', 'super_admin', 'admin', 'hr'],
  },
  {
    id: 'transport',
    label: 'Transport & Fleet',
    icon: Bus,
    badge: null,
    category: 'Campus Facilities',
    roles: ['org_head', 'super_admin', 'admin', 'student'],
  },
  {
    id: 'hostel',
    label: 'Hostel Management',
    icon: Home,
    badge: null,
    category: 'Campus Facilities',
    roles: ['org_head', 'super_admin', 'admin', 'student'],
  },
  {
    id: 'reports',
    label: 'Reports & NAAC Analytics',
    icon: BarChart3,
    badge: 'BI',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    category: 'Administrative',
    roles: ['org_head', 'super_admin', 'admin', 'hod'],
  },
  {
    id: 'administration',
    label: 'System & RBAC Governance',
    icon: Shield,
    badge: 'Admin',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    category: 'Administrative',
    roles: ['org_head', 'super_admin', 'admin'],
  },
];

export default function Sidebar({
  activeItem = 'dashboard',
  onSelectItem,
  isMobileOpen = false,
  onCloseMobile,
  activeWorkspace
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = navigationItems.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 sm:w-68 bg-white border-r border-slate-200/90 flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 shadow-lg lg:shadow-none ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 sm:px-5 border-b border-slate-200/80 flex items-center justify-between bg-gradient-to-r from-white via-slate-50/50 to-blue-50/20">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-700 to-indigo-700 p-0.5 shadow-md shadow-blue-600/20 flex-shrink-0">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center border border-blue-100">
                <Cpu className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold text-slate-900 tracking-tight leading-none truncate">
                  FIT ERP
                </span>
                <span className="text-[9px] font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-1.5 py-0.2 rounded font-mono">
                  CAS
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-semibold truncate mt-0.5">
                Flora Inst. of Tech, Pune
              </span>
            </div>
          </div>

          {/* Close button for mobile */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 lg:hidden cursor-pointer transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Module Search Input */}
        <div className="px-3 pt-3 pb-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search modules..."
              className="w-full pl-8.5 pr-3 py-1.5 bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-xs text-slate-800 placeholder-slate-400 rounded-xl border border-transparent focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
          <div className="px-3 pt-1 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Academic & Campus ERP</span>
            <span className="text-[9px] text-slate-400 font-normal">
              {filteredItems.length} Modules
            </span>
          </div>

          {filteredItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (onSelectItem) {
                    onSelectItem(item.id, item.label);
                  }
                  if (onCloseMobile) {
                    onCloseMobile();
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer text-left ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/90'
                }`}
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div
                    className={`p-1 rounded-lg transition-colors flex-shrink-0 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-500 group-hover:text-blue-600'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge ? (
                  <span
                    className={`px-1.5 py-0.5 text-[9px] font-bold rounded-md border flex-shrink-0 ml-1.5 ${
                      isActive
                        ? 'bg-white/20 text-white border-white/30'
                        : item.badgeColor || 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : isActive ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0 ml-1.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                )}
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="py-6 text-center text-xs text-slate-400">
              No modules match "{searchTerm}"
            </div>
          )}
        </div>

        {/* Footer: Workspace Context Pill */}
        <div className="p-3 border-t border-slate-200/80 bg-slate-50/70">
          <div className="p-2.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span className="flex items-center gap-1">
                <Building2 className="w-3 h-3 text-blue-600" />
                <span className="text-[10px] uppercase font-bold tracking-wider">Context</span>
              </span>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200/80 px-1.5 py-0.5 rounded">
                AY {activeWorkspace?.academicYear || '2026-27'}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-800 truncate">
              {activeWorkspace?.department || 'Computer Engineering'}
            </div>
            <div className="text-[10px] text-slate-500 truncate flex items-center justify-between">
              <span>{activeWorkspace?.branch || 'Main Campus'}</span>
              <span className="text-slate-400">Pune, MH</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
