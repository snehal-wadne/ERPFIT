import React, { useState } from 'react';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Building2,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Cpu,
  BookOpen
} from 'lucide-react';

export default function Signup({ onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    accountType: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Allowed account types for self-registration only
  const accountTypeOptions = [
    {
      value: 'Student',
      label: 'Student',
      desc: 'Enrolled in engineering & technical degree programs',
      icon: GraduationCap,
    },
    {
      value: 'Faculty',
      label: 'Faculty',
      desc: 'Professors, lecturers & research instructors',
      icon: BookOpen,
    },
    {
      value: 'Administrative Staff',
      label: 'Administrative Staff',
      desc: 'Campus operations & academic coordinators',
      icon: Briefcase,
    },
  ];

  const validateField = (name, value, allData = formData) => {
    let error = '';
    switch (name) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Full name is required';
        } else if (value.trim().length < 3) {
          error = 'Full name must be at least 3 characters';
        } else if (!/^[a-zA-Z\s.'-]+$/.test(value)) {
          error = 'Full name can only contain letters and spaces';
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please enter a valid academic/personal email address';
        }
        break;

      case 'mobileNumber':
        if (!value.trim()) {
          error = 'Mobile number is required';
        } else if (!/^[6-9]\d{9}$/.test(value.replace(/\s+/g, ''))) {
          error = 'Enter a valid 10-digit mobile number';
        }
        break;

      case 'accountType':
        if (!value) {
          error = 'Please select an account type';
        } else if (!['Student', 'Faculty', 'Administrative Staff'].includes(value)) {
          error = 'Invalid account type selected';
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters long';
        }
        break;

      case 'confirmPassword':
        if (!value) {
          error = 'Please confirm your password';
        } else if (value !== allData.password) {
          error = 'Passwords do not match';
        }
        break;

      default:
        break;
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...formData, [name]: value };
    setFormData(updatedData);

    if (touched[name]) {
      const error = validateField(name, value, updatedData);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }

    if (name === 'password' && touched.confirmPassword) {
      const confirmError = validateField('confirmPassword', formData.confirmPassword, updatedData);
      setErrors((prev) => ({ ...prev, confirmPassword: confirmError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value, formData);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key], formData);
      if (error) {
        newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    setTouched({
      fullName: true,
      email: true,
      mobileNumber: true,
      accountType: true,
      password: true,
      confirmPassword: true,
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

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      mobileNumber: '',
      accountType: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-slate-100/80 flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans text-slate-800">
      {/* Main Two-Column Card Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        
        {/* LEFT COLUMN: Flora Institute of Technology Branding */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50 p-8 sm:p-12 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-slate-200">
          
          {/* Subtle Ambient Shapes */}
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

            {/* Institute & App Titles */}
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
              Official digital gateway for Flora Institute of Technology, Pune. Register to manage academic records, semester course registrations, and institutional resources.
            </p>
          </div>

          {/* Middle Section: Highlights */}
          <div className="my-8 relative z-10 space-y-3">
            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Academic & Technology Excellence</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Automated coursework, examination portals, and grade management.</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/90 border border-slate-200/90 shadow-xs flex items-center space-x-3.5">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Enterprise Access Governance</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Strict role-based isolation for students, faculty, and administrative staff.</p>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-4 border-t border-slate-200/90 relative z-10">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>© {new Date().getFullYear()} Flora Institute of Technology</span>
              <span className="text-[11px] text-slate-400">CAS Enterprise v1.0</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sign Up Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white">
          
          {submittedData ? (
            /* SUCCESS STATE DISPLAY */
            <div className="max-w-lg mx-auto w-full py-6 text-center space-y-6 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-900">
                  Registration Successful!
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Welcome to <strong className="text-slate-800">Flora Institute of Technology, Pune</strong>. Your account has been registered for the College Administrative System.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Full Name:</span>
                  <span className="font-semibold text-slate-800">{submittedData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Email Address:</span>
                  <span className="font-semibold text-slate-800">{submittedData.email}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-slate-500 font-medium">Mobile Number:</span>
                  <span className="font-semibold text-slate-800">+91 {submittedData.mobileNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Account Type:</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
                    {submittedData.accountType}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 text-left flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
                <span className="leading-relaxed">
                  <strong>Notice:</strong> Administrative privileges (Admin, Super Admin, HOD, Organization Head, Accounts, Librarian) are assigned internally by the CAS Administration via RBAC.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-xs transition-colors cursor-pointer"
                >
                  Register Another Account
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigateToLogin) {
                      onNavigateToLogin();
                    }
                  }}
                  className="flex-1 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Login</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* SIGNUP FORM */
            <div className="max-w-xl mx-auto w-full">
              
              {/* Form Header */}
              <div className="mb-6">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Create Your Account
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Enter your details below to register for the College Administrative System
                </p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="e.g. Harshal Sharma"
                      className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName && touched.fullName
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                  </div>
                  {errors.fullName && touched.fullName && (
                    <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address & Mobile Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="name@florainstitute.edu.in"
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.email && touched.email
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                    </div>
                    {errors.email && touched.email && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        name="mobileNumber"
                        maxLength="10"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="9876543210"
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.mobileNumber && touched.mobileNumber
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && touched.mobileNumber && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>
                </div>

                {/* Account Type Selection */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-700">
                      Account Type <span className="text-rose-500">*</span>
                    </label>
                    <span className="text-[11px] text-slate-400">
                      (RBAC roles assigned internally)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {accountTypeOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = formData.accountType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            const updatedData = { ...formData, accountType: option.value };
                            setFormData(updatedData);
                            setTouched((prev) => ({ ...prev, accountType: true }));
                            setErrors((prev) => ({ ...prev, accountType: '' }));
                          }}
                          className={`flex flex-col items-start p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-blue-50/90 border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
                              : 'bg-slate-50/60 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full mb-1">
                            <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                            )}
                          </div>
                          <span className={`text-xs font-bold ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>
                            {option.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.accountType && touched.accountType && (
                    <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.accountType}
                    </p>
                  )}
                </div>

                {/* Password & Confirm Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Password */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Password <span className="text-rose-500">*</span>
                    </label>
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
                        placeholder="Create strong password"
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

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Confirm Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Re-enter password"
                        className={`w-full pl-10 pr-10 py-2.5 bg-slate-50/60 border rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.confirmPassword && touched.confirmPassword
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && touched.confirmPassword && (
                      <p className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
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
                        <span>Creating Account...</span>
                      </>
                    ) : (
                      <>
                        <span>Create Account</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                {/* Switch to Login Link */}
                <div className="pt-2 text-center text-xs text-slate-500">
                  <span>Already have an account? </span>
                  <a
                    href="#login"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigateToLogin) {
                        onNavigateToLogin();
                      }
                    }}
                    className="font-semibold text-blue-600 hover:text-blue-700 hover:underline transition-colors ml-1 cursor-pointer"
                  >
                    Login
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
