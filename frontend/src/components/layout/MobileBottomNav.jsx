import React from 'react';
import {
  LayoutDashboard,
  CalendarCheck2,
  GraduationCap,
  Wallet,
  Menu,
} from 'lucide-react';

export default function MobileBottomNav({
  activeItem,
  onSelectItem,
  onOpenMobileSidebar,
}) {
  const primaryTabs = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck2 },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'fees', label: 'Fees', icon: Wallet },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 lg:hidden shadow-[0_-4px_16px_rgba(0,0,0,0.04)] pb-[max(env(safe-area-inset-bottom),0.5rem)]">
      <div className="flex items-center justify-around px-2 py-1">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeItem === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectItem(tab.id, tab.label)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all cursor-pointer select-none ${
                isActive
                  ? 'text-blue-600 font-bold'
                  : 'text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              <div
                className={`p-1 rounded-lg transition-transform ${
                  isActive ? 'bg-blue-50 scale-110' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5">{tab.label}</span>
            </button>
          );
        })}

        {/* More button to toggle full module drawer */}
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="flex flex-col items-center justify-center py-1.5 px-3 rounded-xl text-slate-500 hover:text-slate-900 transition-all cursor-pointer select-none"
        >
          <div className="p-1 rounded-lg">
            <Menu className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-medium tracking-tight mt-0.5">Modules</span>
        </button>
      </div>
    </div>
  );
}
