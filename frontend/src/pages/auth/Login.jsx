import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Building2,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  LogIn
} from 'lucide-react';

export default function Login({ onNavigateToSignup, onLoginSuccess }) {
  const [formData, setFormData] = useState({
    identifier: '',
    password: '',
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'identifier':
        if (!value.trim()) {
          error = 'Email Address or Student/Employee ID is required';
        } else if (value.trim().length < 3) {
          error = 'ID must be at least 3 characters';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters';
        }
        break;

      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    const updatedData = { ...formData, [name]: val };
    setFormData(updatedData);

    if (touched[name] && type !== 'checkbox') {
      const error = validateField(name, val);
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
    const identifierError = validateField('identifier', formData.identifier);
    if (identifierError) newErrors.identifier = identifierError;

    const passwordError = validateField('password', formData.password);
    if (passwordError) newErrors.password = passwordError;

    setErrors(newErrors);
    setTouched({
      identifier: true,
      password: true,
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
      setSubmittedData({ ...formData });
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      identifier: '',
      password: '',
      rememberMe: false,
    });
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-slate-100/80 flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans text-slate-800">
      {/* Main Two-Column Card Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        
        {/* LEFT COLUMN: Flora Institute of Technology Branding */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 p-8 sm:p-12 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-slate-200">
          
          {/* Subtle Ambient Backdrops */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -ml-24 -mb-24"></div>

          {/* Top Branding Section */}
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
                <span>CAS Academic Portal</span>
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
              Official digital gateway for students, faculty, and staff. Access course registrations, academic schedules, departmental resources, and administrative services.
            </p>
          </div>

          {/* Middle Section: Highlights */}
          <div className="my-8 relative z-10 space-y-3">
            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Academic & Engineering Hub</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Real-time attendance, semester transcripts, and course schedules.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Enterprise Access Governance</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Secure, role-based workflows for students, faculty, and staff.</p>
              </div>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="pt-4 border-t border-slate-200/90 relative z-10">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>© {new Date().getFullYear()} Flora Institute of Technology</span>
              <span className="text-[11px] text-slate-400">CAS Enterprise v1.0</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Login Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          
          {submittedData ? (
            /* SUCCESS STATE DISPLAY */
            <div className="max-w-md mx-auto w-full py-8 text-center space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">
                  Authentication Successful!
                </h3>
                <p className="text-sm text-slate-600 max-w-sm mx-auto">
                  Welcome to <strong className="text-slate-800">Flora Institute of Technology</strong> College Administrative System.
                </p>
              </div>

              {/* Login Info Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">User Identifier:</span>
                  <span className="font-semibold text-slate-800">{submittedData.identifier}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Session Status:</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Active Session Verified
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (onLoginSuccess) {
                      onLoginSuccess(submittedData);
                    }
                  }}
                  className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Select Workspace Context</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full px-5 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-xs transition-all cursor-pointer"
                >
                  Sign Out / Switch User
                </button>
              </div>
            </div>
          ) : (
            /* LOGIN FORM */
            <div className="max-w-md mx-auto w-full">
              
              {/* Form Header */}
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Welcome Back
                </h3>
                <p className="text-sm text-slate-500 mt-1.5">
                  Sign in to your College Administrative System account
                </p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                
                {/* Identifier: Email or Student/Employee ID */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address / Student or Employee ID <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="identifier"
                      value={formData.identifier}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="name@florainstitute.edu.in or FIT-1024"
                      className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        errors.identifier && touched.identifier
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                  </div>
                  {errors.identifier && touched.identifier && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.identifier}
                    </p>
                  )}
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Password <span className="text-rose-500">*</span>
                    </label>
                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault();
                        alert("Password recovery module will be enabled in a future update.");
                      }}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors"
                    >
                      Forgot Password?
                    </a>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Enter your password"
                      className={`w-full pl-10 pr-10 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        errors.password && touched.password
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && touched.password && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me */}
                <div className="flex items-center pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="w-4 h-4 text-blue-600 bg-slate-50 border-slate-300 rounded focus:ring-blue-500 focus:ring-2 cursor-pointer"
                    />
                    <span className="text-xs font-medium text-slate-600">
                      Remember me on this device
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 shadow-md shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Authenticating...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Login</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                {/* Switch to Signup Link */}
                <div className="pt-3 text-center text-xs text-slate-500">
                  <span>Don't have an account? </span>
                  <a
                    href="#signup"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigateToSignup) {
                        onNavigateToSignup();
                      }
                    }}
                    className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors ml-1 cursor-pointer"
                  >
                    Create Account
                  </a>
                </div>

              </form>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
