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
  LogOut
} from 'lucide-react';

export default function WorkspaceSelection({ onBackToLogin, onWorkspaceSelected }) {
  const [workspaceData, setWorkspaceData] = useState({
    organization: 'Flora Institute of Technology, Pune',
    branch: '',
    department: '',
    academicYear: '2026-27',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedContext, setSelectedContext] = useState(null);

  const branchOptions = [
    { value: 'Main Campus', label: 'Main Campus', location: 'Pune - Main Academic Hub' },
    { value: 'Pune Campus', label: 'Pune Campus', location: 'Pune - Technology Park Wing' },
  ];

  const departmentOptions = [
    { value: 'Computer Engineering', label: 'Computer Engineering', code: 'COMP' },
    { value: 'Information Technology', label: 'Information Technology', code: 'IT' },
    { value: 'Mechanical Engineering', label: 'Mechanical Engineering', code: 'MECH' },
    { value: 'Civil Engineering', label: 'Civil Engineering', code: 'CIVIL' },
    { value: 'Electronics', label: 'Electronics', code: 'ELEC' },
  ];

  const academicYearOptions = [
    { value: '2026-27', label: '2026-27 (Current Active Term)', isCurrent: true },
    { value: '2025-26', label: '2025-26', isCurrent: false },
    { value: '2024-25', label: '2024-25', isCurrent: false },
  ];

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'branch':
        if (!value) {
          error = 'Please select an institution branch';
        }
        break;
      case 'department':
        if (!value) {
          error = 'Please select your department';
        }
        break;
      case 'academicYear':
        if (!value) {
          error = 'Please select an academic year';
        }
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...workspaceData, [name]: value };
    setWorkspaceData(updated);

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateAll = () => {
    const newErrors = {};
    const branchErr = validateField('branch', workspaceData.branch);
    if (branchErr) newErrors.branch = branchErr;

    const deptErr = validateField('department', workspaceData.department);
    if (deptErr) newErrors.department = deptErr;

    const yearErr = validateField('academicYear', workspaceData.academicYear);
    if (yearErr) newErrors.academicYear = yearErr;

    setErrors(newErrors);
    setTouched({
      branch: true,
      department: true,
      academicYear: true,
    });

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateAll()) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedContext({ ...workspaceData });
      if (onWorkspaceSelected) {
        onWorkspaceSelected(workspaceData);
      }
    }, 600);
  };

  const handleReset = () => {
    setSelectedContext(null);
  };

  return (
    <div className="min-h-screen bg-slate-100/80 flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans text-slate-800">
      {/* Main Two-Column Card Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        
        {/* LEFT COLUMN: Flora Institute of Technology Identity */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 p-8 sm:p-12 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-slate-200">
          
          {/* Subtle Ambient Backdrops */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24"></div>

          {/* Top Section */}
          <div className="relative z-10">
            
            {/* Logo Placeholder */}
            <div className="flex items-center space-x-3.5 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-0.5 shadow-md shadow-blue-500/20">
                <div className="w-full h-full bg-white rounded-[14px] flex flex-col items-center justify-center border border-blue-100">
                  <Cpu className="w-7 h-7 text-blue-600" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-wider text-blue-700 uppercase bg-blue-100/70 px-2.5 py-0.5 rounded-full border border-blue-200 w-fit">
                  Logo Placeholder
                </span>
                <span className="text-xs text-slate-500 font-semibold tracking-wide mt-0.5">
                  Flora Institute of Technology
                </span>
              </div>
            </div>

            {/* Title & Badge */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-100/80 text-blue-800 border border-blue-200/80 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>CAS Environment Setup</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Flora Institute of Technology, <span className="text-blue-600">Pune</span>
              </h1>

              <div className="flex items-center gap-2 pt-1">
                <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <h2 className="text-lg font-bold text-slate-700">
                  College Administrative System
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 text-sm text-slate-600 leading-relaxed font-normal">
              Select your active campus branch, departmental unit, and academic calendar term. 
              This configures your access permissions, course registries, and administrative dashboards.
            </p>
          </div>

          {/* Middle Section: Highlights */}
          <div className="my-8 relative z-10 space-y-3">
            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Multi-Branch Architecture</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Seamless context switching between campuses and engineering wings.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Departmental Isolation</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">RBAC ensures students & faculty access relevant academic syllabi.</p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-4 border-t border-slate-200/90 relative z-10">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>© {new Date().getFullYear()} Flora Institute of Technology</span>
              <span className="text-[11px] text-slate-400">CAS Setup v1.0</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Workspace Selection Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          
          {selectedContext ? (
            /* SELECTED WORKSPACE SUCCESS STATE */
            <div className="max-w-md mx-auto w-full py-6 text-center space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">
                  Workspace Active!
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  Your institutional workspace context has been configured successfully.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Organization:</span>
                  <span className="font-semibold text-slate-800 text-right">{selectedContext.organization}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Branch:</span>
                  <span className="font-semibold text-slate-800">{selectedContext.branch}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Department:</span>
                  <span className="font-semibold text-slate-800">{selectedContext.department}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Academic Year:</span>
                  <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {selectedContext.academicYear}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 text-left flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600" />
                <span className="leading-relaxed">
                  <strong>Prototype Status:</strong> The workspace selection is confirmed for this session. The interactive Dashboard will be developed in the upcoming phase.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onWorkspaceSelected) {
                      onWorkspaceSelected(selectedContext);
                    }
                  }}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Enter Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-xs transition-colors cursor-pointer"
                >
                  Change Workspace
                </button>
              </div>
            </div>
          ) : (
            /* SELECTION FORM */
            <div className="max-w-lg mx-auto w-full">
              
              {/* Form Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Select Your Workspace
                  </h3>
                  {onBackToLogin && (
                    <button
                      type="button"
                      onClick={onBackToLogin}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  )}
                </div>
                <p className="text-sm text-slate-500 mt-1.5">
                  Choose the organization, branch, department and academic year to continue.
                </p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                
                {/* 1. Organization (Default / Locked) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Organization <span className="text-blue-600 font-normal">(Default Context)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Building2 className="w-4 h-4 text-blue-600" />
                    </div>
                    <input
                      type="text"
                      name="organization"
                      value={workspaceData.organization}
                      readOnly
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-100/80 border border-slate-200 rounded-xl text-sm text-slate-800 font-semibold cursor-not-allowed select-none"
                    />
                  </div>
                </div>

                {/* 2. Branch Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Branch <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <select
                      name="branch"
                      value={workspaceData.branch}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-8 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all cursor-pointer ${
                        errors.branch && touched.branch
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    >
                      <option value="">-- Choose Branch --</option>
                      {branchOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label} ({opt.location})
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.branch && touched.branch && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.branch}
                    </p>
                  )}
                </div>

                {/* 3. Department Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Department <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <GraduationCap className="w-4 h-4" />
                    </div>
                    <select
                      name="department"
                      value={workspaceData.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-8 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all cursor-pointer ${
                        errors.department && touched.department
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    >
                      <option value="">-- Choose Department --</option>
                      {departmentOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.department && touched.department && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.department}
                    </p>
                  )}
                </div>

                {/* 4. Academic Year Dropdown */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Academic Year <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <select
                      name="academicYear"
                      value={workspaceData.academicYear}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-8 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 transition-all cursor-pointer ${
                        errors.academicYear && touched.academicYear
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    >
                      <option value="">-- Choose Academic Year --</option>
                      {academicYearOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.academicYear && touched.academicYear && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.academicYear}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 shadow-md shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Initializing Workspace...</span>
                      </>
                    ) : (
                      <>
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                {/* Optional Back / Logout link */}
                <div className="pt-2 text-center text-xs text-slate-500">
                  {onBackToLogin && (
                    <button
                      type="button"
                      onClick={onBackToLogin}
                      className="font-medium text-slate-500 hover:text-slate-800 hover:underline transition-colors cursor-pointer inline-flex items-center gap-1"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Back to Login / Logout</span>
                    </button>
                  )}
                </div>

              </form>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
