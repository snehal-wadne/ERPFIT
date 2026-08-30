import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Navbar from '../../components/layout/Navbar';
import StatCard from '../../components/dashboard/StatCard';
import {
  Users,
  GraduationCap,
  Building2,
  CalendarCheck2,
  Wallet,
  FileSpreadsheet,
  Megaphone,
  Activity,
  ArrowRight,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Sparkles,
  BookOpen,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function Dashboard({ userSession, activeWorkspace, onLogout, onSwitchWorkspace }) {
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const handleSelectModule = (id, label) => {
    setActiveSidebarItem(id);
    if (id !== 'dashboard') {
      setToastMessage(`Module "${label}" is prepared for RBAC role implementation in the next phase.`);
      setTimeout(() => setToastMessage(null), 3500);
    }
  };

  // Mock Overview Data
  const departmentEnrollment = [
    { name: 'Computer Engineering', count: 720, capacity: 800, color: 'bg-blue-600' },
    { name: 'Information Technology', count: 580, capacity: 640, color: 'bg-indigo-600' },
    { name: 'Mechanical Engineering', count: 520, capacity: 600, color: 'bg-amber-500' },
    { name: 'Civil Engineering', count: 480, capacity: 600, color: 'bg-emerald-500' },
    { name: 'Electronics', count: 545, capacity: 600, color: 'bg-purple-600' },
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'admission',
      title: 'New Admission Application Submitted',
      desc: 'Rohit Verma applied for B.Tech in Computer Engineering (Merit Score: 94.2%).',
      time: '18 minutes ago',
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      id: 2,
      type: 'attendance',
      title: 'Department Attendance Logged',
      desc: 'Semester V attendance recorded across 14 lectures with 96.4% participation.',
      time: '1 hour ago',
      icon: CalendarCheck2,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      id: 3,
      type: 'fee',
      title: 'Tuition Fee Payment Recorded',
      desc: 'Receipt #FIT-2026-9021 confirmed for ₹45,000 via Online Net Banking.',
      time: '2 hours ago',
      icon: Wallet,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      id: 4,
      type: 'exam',
      title: 'Mid-Term Exam Schedule Published',
      desc: 'Autumn 2026 Autonomous Examination datesheet released by Examination Cell.',
      time: '4 hours ago',
      icon: FileSpreadsheet,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
  ];

  const collegeNotices = [
    {
      id: 1,
      title: 'Submission of Final Year Project Synopses',
      desc: 'All 8th semester engineering teams must submit project abstracts to respective HODs by Sep 15.',
      category: 'Academic',
      priority: 'High Priority',
      date: 'Aug 30, 2026',
      badgeColor: 'bg-rose-100 text-rose-700 border-rose-200',
    },
    {
      id: 2,
      title: 'AICTE National Hackathon Registration Open',
      desc: 'Inter-collegiate hackathon teams can register through the CAS Student Portal until Sep 10.',
      category: 'Events',
      priority: 'General Notice',
      date: 'Aug 28, 2026',
      badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
    },
    {
      id: 3,
      title: 'Central Library RFID Digital Kiosks Go Live',
      desc: 'Self-checkout and return automated RFID kiosks are now operational across 3 floors.',
      category: 'Campus Facilities',
      priority: 'Update',
      date: 'Aug 26, 2026',
      badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100/70 flex font-sans text-slate-800">
      
      {/* 1. LEFT SIDEBAR */}
      <Sidebar
        activeItem={activeSidebarItem}
        onSelectItem={handleSelectModule}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        activeWorkspace={activeWorkspace}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        
        {/* 2. TOP NAVBAR */}
        <Navbar
          pageTitle="College Administrative System"
          userSession={userSession}
          activeWorkspace={activeWorkspace}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          onLogout={onLogout}
          onSwitchWorkspace={onSwitchWorkspace}
        />

        {/* Dashboard Body Content */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Toast Alert for Module Placeholders */}
          {toastMessage && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-between text-xs text-blue-900 shadow-sm animate-fadeIn">
              <div className="flex items-center space-x-2.5">
                <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span className="font-semibold">{toastMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                className="font-bold text-blue-600 hover:text-blue-800 ml-4 cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 3. MAIN DASHBOARD HEADER */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  <Building2 className="w-3.5 h-3.5 text-blue-600" />
                  <span>Flora Institute of Technology, Pune</span>
                </div>
                
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Welcome Back, {userSession?.fullName || userSession?.identifier || 'Administrator'}
                </h2>
                
                <p className="text-sm text-slate-500 max-w-2xl">
                  Overview of campus operations, student attendance, departmental registries, and financial metrics for <strong>{activeWorkspace?.department || 'Computer Engineering'}</strong> ({activeWorkspace?.branch || 'Main Campus'}).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage("Admissions module export triggered.");
                    setTimeout(() => setToastMessage(null), 3000);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 transition-colors shadow-xs cursor-pointer"
                >
                  Generate Report
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage("Academic Notice Composer will open in the next phase.");
                    setTimeout(() => setToastMessage(null), 3000);
                  }}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>Publish Notice</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. SUMMARY STAT CARDS (6 CARDS) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <StatCard
              title="Total Students"
              value="2,845"
              subtitle="Enrolled in Degree Programs"
              icon={GraduationCap}
              trend="+4.8%"
              trendType="up"
              badgeColor="blue"
            />
            <StatCard
              title="Faculty & Staff"
              value="164"
              subtitle="98% Active Today"
              icon={Users}
              trend="+2 New"
              trendType="up"
              badgeColor="indigo"
            />
            <StatCard
              title="Departments"
              value="5"
              subtitle="Engineering & Tech Wings"
              icon={Building2}
              trend="All Operational"
              trendType="neutral"
              badgeColor="purple"
            />
            <StatCard
              title="Today's Attendance"
              value="94.2%"
              subtitle="2,680 Present in Lectures"
              icon={CalendarCheck2}
              trend="+1.2%"
              trendType="up"
              badgeColor="emerald"
            />
            <StatCard
              title="Fee Collection"
              value="₹1.84 Cr"
              subtitle="86.4% Term Fees Cleared"
              icon={Wallet}
              trend="₹28.4L Pending"
              trendType="neutral"
              badgeColor="amber"
            />
            <StatCard
              title="Upcoming Exams"
              value="12"
              subtitle="Mid-Terms in 14 Days"
              icon={FileSpreadsheet}
              trend="Oct 12 Start"
              trendType="neutral"
              badgeColor="rose"
            />
          </div>

          {/* 4. OVERVIEW SECTION (CHARTS / VISUAL PROGRESS) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Student Enrollment by Department */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Departmental Student Enrollment
                  </h3>
                  <p className="text-xs text-slate-500">
                    Active headcount vs sanctioned intake capacity for 2026-27
                  </p>
                </div>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200">
                  Total: 2,845 / 3,280
                </span>
              </div>

              <div className="space-y-4 pt-1">
                {departmentEnrollment.map((dept) => {
                  const percentage = Math.round((dept.count / dept.capacity) * 100);
                  return (
                    <div key={dept.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-slate-800">{dept.name}</span>
                        <span className="text-slate-500 font-medium">
                          <strong className="text-slate-800">{dept.count}</strong> / {dept.capacity} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${dept.color}`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Attendance & Academic Execution Rate */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Academic Performance & Attendance
                </h3>
                <p className="text-xs text-slate-500">
                  Weekly benchmark metrics across semesters
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Lecture Coverage</span>
                  <div className="text-xl font-extrabold text-blue-600">92.4%</div>
                  <span className="text-[11px] text-slate-400">On-track with syllabus</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Lab Utilization</span>
                  <div className="text-xl font-extrabold text-emerald-600">88.5%</div>
                  <span className="text-[11px] text-slate-400">Practical hours logged</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Faculty Attendance</span>
                  <div className="text-xl font-extrabold text-indigo-600">98.1%</div>
                  <span className="text-[11px] text-slate-400">Biometric verified</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-[11px] font-bold text-slate-500 uppercase">Fee Clearance</span>
                  <div className="text-xl font-extrabold text-purple-600">86.4%</div>
                  <span className="text-[11px] text-slate-400">Autumn term receipts</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>All academic streams are operating under scheduled timelines.</span>
              </div>
            </div>

          </div>

          {/* 5. RECENT ACTIVITY & 6. NOTICES */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* 5. Recent Activity */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Recent Campus Activity
                  </h3>
                  <p className="text-xs text-slate-500">
                    Live chronological administrative log
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-400">Real-Time</span>
              </div>

              <div className="space-y-3.5 pt-1">
                {recentActivities.map((act) => {
                  const Icon = act.icon;
                  return (
                    <div
                      key={act.id}
                      className="p-3.5 rounded-2xl bg-slate-50/60 hover:bg-slate-50 border border-slate-200/80 transition-all flex items-start space-x-3.5"
                    >
                      <div className={`p-2 rounded-xl border ${act.color} flex-shrink-0 mt-0.5`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-slate-800 truncate">
                            {act.title}
                          </h4>
                          <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                            {act.time}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                          {act.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6. Official Notices */}
            <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Official College Notices
                  </h3>
                  <p className="text-xs text-slate-500">
                    Broadcasted administrative announcements
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage("Notices archive will open in the next phase.");
                    setTimeout(() => setToastMessage(null), 3000);
                  }}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>View All</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3.5 pt-1">
                {collegeNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className="p-4 rounded-2xl bg-slate-50/60 hover:bg-slate-50 border border-slate-200/80 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-800 leading-snug">
                        {notice.title}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border whitespace-nowrap ${notice.badgeColor}`}>
                        {notice.priority}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {notice.desc}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-200/60">
                      <span>Category: <strong className="text-slate-600">{notice.category}</strong></span>
                      <span>Published: {notice.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RBAC Architecture Notice Pill */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-slate-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-lg bg-blue-600 text-white">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-900">Prototype Phase 1 Complete:</span>
                <span className="ml-1 text-slate-600">
                  The dashboard components and navigation items are modularized for upcoming Role-Based Access Control (RBAC) filtering.
                </span>
              </div>
            </div>
            <span className="text-[11px] font-bold text-blue-700 bg-white px-3 py-1 rounded-full border border-blue-200 whitespace-nowrap shadow-2xs">
              CAS v1.0 • FIT Pune
            </span>
          </div>

        </main>
      </div>

    </div>
  );
}
