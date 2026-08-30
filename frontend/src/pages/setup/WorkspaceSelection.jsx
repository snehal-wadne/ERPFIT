import React, { useState } from 'react';
import {
  Building2,
  MapPin,
  GraduationCap,
  Calendar,
  Layers,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Cpu,
  LogOut,
  Check
} from 'lucide-react';

export default function WorkspaceSelection({ onBackToLogin, onWorkspaceSelected }) {
  const [workspaceData, setWorkspaceData] = useState({
    organization: 'Flora Institute of Technology, Pune',
    branch: 'Main Campus',
    department: 'Computer Engineering',
    academicYear: '2026-27',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedContext, setSelectedContext] = useState(null);

  const branchOptions = [
    { value: 'Main Campus', label: 'Main Campus', location: 'Pune - Main Academic & Engineering Wing' },
    { value: 'Pune Campus', label: 'Technology Park Campus', location: 'Pune - Innovation & Research Hub' },
  ];

  const departmentOptions = [
    { value: 'Computer Engineering', label: 'Computer Engineering', code: 'COMP', intake: '720 Students' },
    { value: 'Information Technology', label: 'Information Technology', code: 'IT', intake: '580 Students' },
    { value: 'Mechanical Engineering', label: 'Mechanical Engineering', code: 'MECH', intake: '520 Students' },
    { value: 'Civil Engineering', label: 'Civil Engineering', code: 'CIVIL', intake: '480 Students' },
    { value: 'Electronics', label: 'Electronics & Telecom', code: 'E&TC', intake: '545 Students' },
  ];

  const academicYearOptions = [
    { value: '2026-27', label: '2026-27', isCurrent: true, term: 'Autumn & Spring' },
    { value: '2025-26', label: '2025-26', isCurrent: false, term: 'Archive' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!workspaceData.branch || !workspaceData.department || !workspaceData.academicYear) {
      setErrors({ form: 'Please select branch, department, and academic year' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedContext({ ...workspaceData });
      if (onWorkspaceSelected) {
        onWorkspaceSelected(workspaceData);
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-100/80 flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans text-slate-800 antialiased">
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-0 sm:min-h-[640px]">
        
        {/* LEFT COLUMN: Flora Institute Branding */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 sm:p-10 lg:p-12 text-white flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-700">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24"></div>

          <div className="relative z-10">
            <div className="flex items-center space-x-3.5 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 p-0.5 shadow-lg shadow-blue-500/30">
                <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center border border-blue-400/30">
                  <Cpu className="w-6 h-6 text-blue-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-wider text-blue-300 uppercase bg-blue-500/20 px-2.5 py-0.5 rounded-full border border-blue-400/30 w-fit">
                  Autonomous System
                </span>
                <span className="text-xs text-slate-300 font-semibold tracking-wide mt-1">
                  Flora Institute of Technology
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>CAS Environment Configuration</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Select Your Workspace
              </h1>

              <div className="flex items-center gap-2 pt-1">
                <Building2 className="w-4.5 h-4.5 text-blue-400 flex-shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-slate-200">
                  Department & Campus Context
                </h2>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Configure your active campus branch, departmental unit, and academic calendar term to initialize your role permissions and lecture schedules.
            </p>
          </div>

          <div className="my-6 relative z-10 space-y-2.5 hidden sm:block">
            <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/20">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Multi-Department ERP Routing</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Isolated registers for Computer, IT, Mechanical, Civil, and E&TC.</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-700/80 relative z-10 flex items-center justify-between text-xs text-slate-400">
            <span>© {new Date().getFullYear()} FIT Pune</span>
            <span className="text-[10px] text-slate-500 font-mono">CAS v1.0 Production</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Selection Form */}
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-lg mx-auto w-full">
            
            {/* Header */}
            <div className="mb-5">
              <div className="flex items-center justify-between">
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Academic Context Setup
                </h3>
                {onBackToLogin && (
                  <button
                    type="button"
                    onClick={onBackToLogin}
                    className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Choose the branch, department, and academic year to launch your dashboard.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* 1. Branch Card Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  1. Institution Campus Branch
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {branchOptions.map((br) => {
                    const isSelected = workspaceData.branch === br.value;
                    return (
                      <button
                        key={br.value}
                        type="button"
                        onClick={() => setWorkspaceData((prev) => ({ ...prev, branch: br.value }))}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-500/20'
                            : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                            {br.label}
                          </span>
                          {isSelected && <Check className="w-4 h-4 text-blue-600" />}
                        </div>
                        <p className="text-[10px] text-slate-500">{br.location}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Department Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. Engineering Department
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {departmentOptions.map((dept) => {
                    const isSelected = workspaceData.department === dept.value;
                    return (
                      <button
                        key={dept.value}
                        type="button"
                        onClick={() => setWorkspaceData((prev) => ({ ...prev, department: dept.value }))}
                        className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-500/20'
                            : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                          isSelected ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {dept.code}
                        </span>
                        <div className={`text-xs font-bold mt-1 truncate ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                          {dept.label}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{dept.intake}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Academic Year Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  3. Academic Calendar Term
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {academicYearOptions.map((yr) => {
                    const isSelected = workspaceData.academicYear === yr.value;
                    return (
                      <button
                        key={yr.value}
                        type="button"
                        onClick={() => setWorkspaceData((prev) => ({ ...prev, academicYear: yr.value }))}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-500/20'
                            : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-800'}`}>
                            AY {yr.label}
                          </span>
                          {yr.isCurrent && (
                            <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                              Current Active
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{yr.term}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Launch Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 shadow-md shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Initializing ERP Dashboard...</span>
                    </>
                  ) : (
                    <>
                      <span>Launch College Administrative System</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </>
                  )}
                </button>
              </div>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}
