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
  BookOpen,
  ArrowLeft
} from 'lucide-react';

export default function Signup({ onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    accountType: 'Student',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const accountTypeOptions = [
    {
      value: 'Student',
      label: 'Student',
      desc: 'Enrolled in B.Tech / Diploma',
      icon: GraduationCap,
    },
    {
      value: 'Faculty',
      label: 'Faculty',
      desc: 'Professors & Instructors',
      icon: BookOpen,
    },
    {
      value: 'Administrative Staff',
      label: 'Staff',
      desc: 'Campus Coordinators',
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
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = 'Please enter a valid email address';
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
        }
        break;

      case 'password':
        if (!value) {
          error = 'Password is required';
        } else if (value.length < 6) {
          error = 'Password must be at least 6 characters';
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
    }, 500);
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      mobileNumber: '',
      accountType: 'Student',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
    setTouched({});
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-slate-100/80 flex items-center justify-center p-3 sm:p-6 lg:p-10 font-sans text-slate-800 antialiased">
      {/* Main Container */}
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-xl shadow-slate-200/80 border border-slate-200/90 overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-0 sm:min-h-[660px]">
        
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
                  SPPU Affiliated • Pune
                </span>
                <span className="text-xs text-slate-300 font-semibold tracking-wide mt-1">
                  Flora Institute of Technology
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>CAS Self-Registration</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
                Create Your Account
              </h1>

              <div className="flex items-center gap-2 pt-1">
                <Building2 className="w-4.5 h-4.5 text-blue-400 flex-shrink-0" />
                <h2 className="text-base sm:text-lg font-bold text-slate-200">
                  College Administrative System
                </h2>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Register candidate credentials to access academic course registers, daily lecture timetables, and campus fee ledgers.
            </p>
          </div>

          <div className="my-6 relative z-10 space-y-2.5 hidden sm:block">
            <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-blue-500/20 text-blue-300 border border-blue-400/20">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">Student & Academic Hub</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">Automated registration for engineering semesters.</p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-700/80 relative z-10 flex items-center justify-between text-xs text-slate-400">
            <span>© {new Date().getFullYear()} FIT Pune</span>
            <span className="text-[10px] text-slate-500 font-mono">CAS v1.0 Production</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Sign Up Form */}
        <div className="lg:col-span-7 p-5 sm:p-8 lg:p-12 flex flex-col justify-center bg-white">
          
          {submittedData ? (
            /* SUCCESS STATE DISPLAY */
            <div className="max-w-lg mx-auto w-full py-6 text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 shadow-md shadow-emerald-500/10">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Registration Successful!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Welcome to <strong className="text-slate-800">Flora Institute of Technology, Pune</strong>. Your account has been registered.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 text-left space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">Candidate Name:</span>
                  <span className="font-bold text-slate-800">{submittedData.fullName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">Email:</span>
                  <span className="font-semibold text-slate-800 font-mono">{submittedData.email}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">Mobile:</span>
                  <span className="font-semibold text-slate-800">+91 {submittedData.mobileNumber}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500 font-medium">Account Category:</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
                    {submittedData.accountType}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-2xs transition-colors cursor-pointer"
                >
                  Register Another
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigateToLogin) {
                      onNavigateToLogin();
                    }
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* SIGNUP FORM */
            <div className="max-w-xl mx-auto w-full">
              
              {/* Form Header */}
              <div className="mb-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                    Candidate Registration
                  </h3>
                  {onNavigateToLogin && (
                    <button
                      type="button"
                      onClick={onNavigateToLogin}
                      className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back</span>
                    </button>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Enter your details to create an account on the FIT CAS portal
                </p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                      placeholder="e.g. Aarav Sharma"
                      className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName && touched.fullName
                          ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                          : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                      }`}
                    />
                  </div>
                  {errors.fullName && touched.fullName && (
                    <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address & Mobile Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.email && touched.email
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                    </div>
                    {errors.email && touched.email && (
                      <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Phone className="w-4 h-4" />
                      </div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        name="mobileNumber"
                        maxLength="10"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="9876543210"
                        className={`w-full pl-10 pr-4 py-2.5 bg-slate-50/70 border rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.mobileNumber && touched.mobileNumber
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                    </div>
                    {errors.mobileNumber && touched.mobileNumber && (
                      <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{errors.mobileNumber}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Account Type Selection */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Account Category <span className="text-rose-500">*</span>
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    {accountTypeOptions.map((option) => {
                      const Icon = option.icon;
                      const isSelected = formData.accountType === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setFormData((prev) => ({ ...prev, accountType: option.value }));
                            setErrors((prev) => ({ ...prev, accountType: '' }));
                          }}
                          className={`p-2.5 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
                            isSelected
                              ? 'bg-blue-50 border-blue-600 text-blue-900 ring-2 ring-blue-500/20'
                              : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100 text-slate-700'
                          }`}
                        >
                          <Icon className={`w-4 h-4 mb-1 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                          <span className="text-[11px] font-bold truncate">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Password & Confirm */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                        placeholder="Min 6 characters"
                        className={`w-full pl-10 pr-10 py-2.5 bg-slate-50/70 border rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.password && touched.password
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.password && touched.password && (
                      <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{errors.password}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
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
                        className={`w-full pl-10 pr-10 py-2.5 bg-slate-50/70 border rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.confirmPassword && touched.confirmPassword
                            ? 'border-rose-400 focus:ring-rose-400/20 focus:border-rose-500'
                            : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/15'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && touched.confirmPassword && (
                      <p className="mt-1 text-[11px] text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{errors.confirmPassword}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600/30 shadow-md shadow-blue-600/20 disabled:opacity-70 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        <span>Registering Candidate...</span>
                      </>
                    ) : (
                      <>
                        <span>Complete Registration</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>

                {/* Switch to Login Link */}
                <div className="pt-2 text-center text-xs text-slate-500">
                  <span>Already registered? </span>
                  <a
                    href="#login"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onNavigateToLogin) {
                        onNavigateToLogin();
                      }
                    }}
                    className="font-bold text-blue-600 hover:text-blue-800 hover:underline transition-colors ml-1 cursor-pointer"
                  >
                    Sign In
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
