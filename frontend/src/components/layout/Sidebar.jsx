import React from 'react';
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
  ChevronRight
} from 'lucide-react';

export const navigationItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'hr', 'accounts', 'exam_cell', 'librarian', 'student', 'parent'],
  },
  {
    id: 'admissions',
    label: 'Admissions',
    icon: UserPlus,
    badge: 'New',
    roles: ['org_head', 'super_admin', 'admin'],
  },
  {
    id: 'students',
    label: 'Students',
    icon: GraduationCap,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty'],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: CalendarCheck2,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student', 'parent'],
  },
  {
    id: 'examination',
    label: 'Examination',
    icon: FileSpreadsheet,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'exam_cell', 'faculty', 'student'],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: Wallet,
    roles: ['org_head', 'super_admin', 'admin', 'accounts', 'student', 'parent'],
  },
  {
    id: 'library',
    label: 'Library',
    icon: BookOpen,
    roles: ['org_head', 'super_admin', 'admin', 'librarian', 'faculty', 'student'],
  },
  {
    id: 'hostel',
    label: 'Hostel',
    icon: Home,
    roles: ['org_head', 'super_admin', 'admin', 'student'],
  },
  {
    id: 'transport',
    label: 'Transport',
    icon: Bus,
    roles: ['org_head', 'super_admin', 'admin', 'student'],
  },
  {
    id: 'hr_payroll',
    label: 'HR & Payroll',
    icon: Users2,
    roles: ['org_head', 'super_admin', 'admin', 'hr'],
  },
  {
    id: 'timetable',
    label: 'Timetable',
    icon: Clock,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student'],
  },
  {
    id: 'notices',
    label: 'Notices',
    icon: Megaphone,
    roles: ['org_head', 'super_admin', 'admin', 'hod', 'faculty', 'student', 'parent'],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    roles: ['org_head', 'super_admin', 'admin', 'hod'],
  },
  {
    id: 'administration',
    label: 'Administration',
    icon: Shield,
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
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 shadow-sm shadow-blue-500/20">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center border border-blue-100">
                <Cpu className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold text-slate-900 tracking-tight leading-none">
                FIT CAS
              </span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                Flora Institute
              </span>
            </div>
          </div>

          {/* Close button for mobile */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Academic Modules
          </div>

          {navigationItems.map((item) => {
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
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 shadow-xs border border-blue-200/80 font-bold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge ? (
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-md bg-emerald-100 text-emerald-700">
                    {item.badge}
                  </span>
                ) : isActive ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer: Workspace Context Pill */}
        <div className="p-3 border-t border-slate-200 bg-slate-50/60">
          <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
              <span>Active Context</span>
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                {activeWorkspace?.academicYear || '2026-27'}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-800 truncate">
              {activeWorkspace?.department || 'Computer Engineering'}
            </div>
            <div className="text-[10px] text-slate-400 truncate">
              {activeWorkspace?.branch || 'Main Campus'} • Pune
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
