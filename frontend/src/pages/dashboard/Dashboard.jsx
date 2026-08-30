import React, { useState } from 'react';
import Sidebar from '../../components/layout/Sidebar';
import Navbar from '../../components/layout/Navbar';
import MobileBottomNav from '../../components/layout/MobileBottomNav';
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
  ChevronRight,
  Search,
  Filter,
  Download,
  Plus,
  Printer,
  Check,
  X,
  Phone,
  Mail,
  ShieldCheck,
  MapPin,
  HelpCircle
} from 'lucide-react';

export default function Dashboard({ userSession, activeWorkspace, onLogout, onSwitchWorkspace }) {
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');
  const [activeSidebarLabel, setActiveSidebarLabel] = useState('Dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Student Directory State
  const [studentSearch, setStudentSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [selectedDivision, setSelectedDivision] = useState('ALL');

  // Attendance Module State
  const [attendanceClass, setAttendanceClass] = useState('TE-COMP-A');
  const [attendanceSubject, setAttendanceSubject] = useState('CS501 - Data Structures & Algorithms');
  const [attendanceDate, setAttendanceDate] = useState('2026-08-30');
  const [attendanceRoster, setAttendanceRoster] = useState([
    { roll: '101', prn: 'FIT2026001', name: 'Aarav Sharma', status: 'P' },
    { roll: '102', prn: 'FIT2026002', name: 'Ananya Deshmukh', status: 'P' },
    { roll: '103', prn: 'FIT2026003', name: 'Rohan Kulkarni', status: 'A' },
    { roll: '104', prn: 'FIT2026004', name: 'Sneha Patil', status: 'P' },
    { roll: '105', prn: 'FIT2026005', name: 'Vikram Joshi', status: 'L' },
    { roll: '106', prn: 'FIT2026006', name: 'Pooja Gaikwad', status: 'P' },
    { roll: '107', prn: 'FIT2026007', name: 'Tanmay More', status: 'P' },
    { roll: '108', prn: 'FIT2026008', name: 'Shruti Shinde', status: 'A' },
  ]);

  // Timetable Selected Day
  const [selectedTimetableDay, setSelectedTimetableDay] = useState('Monday');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSelectModule = (id, label) => {
    setActiveSidebarItem(id);
    setActiveSidebarLabel(label || id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle single attendance student
  const toggleAttendanceStatus = (roll) => {
    setAttendanceRoster((prev) =>
      prev.map((s) => {
        if (s.roll === roll) {
          const next = s.status === 'P' ? 'A' : s.status === 'A' ? 'L' : 'P';
          return { ...s, status: next };
        }
        return s;
      })
    );
  };

  // Mark all attendance
  const markAllAttendance = (status) => {
    setAttendanceRoster((prev) => prev.map((s) => ({ ...s, status })));
    showToast(`All students marked as ${status === 'P' ? 'Present' : 'Absent'}`);
  };

  // Sample Student Data
  const sampleStudents = [
    {
      prn: 'FIT2026001',
      roll: 'TE-01',
      name: 'Aarav Sharma',
      year: 'TE',
      div: 'A',
      dept: 'Computer Engg',
      attendance: 94.8,
      cgpa: '8.92',
      fees: 'Cleared',
      status: 'Active',
    },
    {
      prn: 'FIT2026002',
      roll: 'TE-02',
      name: 'Ananya Deshmukh',
      year: 'TE',
      div: 'A',
      dept: 'Computer Engg',
      attendance: 98.2,
      cgpa: '9.45',
      fees: 'Cleared',
      status: 'Active',
    },
    {
      prn: 'FIT2026003',
      roll: 'TE-03',
      name: 'Rohan Kulkarni',
      year: 'TE',
      div: 'A',
      dept: 'Computer Engg',
      attendance: 71.4,
      cgpa: '7.15',
      fees: 'Pending ₹15,000',
      status: 'Warning',
    },
    {
      prn: 'FIT2026004',
      roll: 'TE-04',
      name: 'Sneha Patil',
      year: 'TE',
      div: 'B',
      dept: 'Computer Engg',
      attendance: 91.0,
      cgpa: '8.60',
      fees: 'Cleared',
      status: 'Active',
    },
    {
      prn: 'FIT2026005',
      roll: 'SE-12',
      name: 'Vikram Joshi',
      year: 'SE',
      div: 'A',
      dept: 'Computer Engg',
      attendance: 88.5,
      cgpa: '8.10',
      fees: 'Cleared',
      status: 'Active',
    },
    {
      prn: 'FIT2026006',
      roll: 'BE-08',
      name: 'Pooja Gaikwad',
      year: 'BE',
      div: 'A',
      dept: 'Computer Engg',
      attendance: 96.0,
      cgpa: '9.12',
      fees: 'Cleared',
      status: 'Active',
    },
    {
      prn: 'FIT2026007',
      roll: 'FE-45',
      name: 'Tanmay More',
      year: 'FE',
      div: 'C',
      dept: 'Computer Engg',
      attendance: 82.3,
      cgpa: '7.80',
      fees: 'Pending ₹20,000',
      status: 'Active',
    },
  ];

  const filteredStudents = sampleStudents.filter((st) => {
    const matchQuery =
      st.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
      st.prn.toLowerCase().includes(studentSearch.toLowerCase()) ||
      st.roll.toLowerCase().includes(studentSearch.toLowerCase());
    const matchYear = selectedYear === 'ALL' || st.year === selectedYear;
    const matchDiv = selectedDivision === 'ALL' || st.div === selectedDivision;
    return matchQuery && matchYear && matchDiv;
  });

  // Department Enrollment Stats
  const departmentEnrollment = [
    { name: 'Computer Engineering', count: 720, capacity: 800, color: 'bg-blue-600' },
    { name: 'Information Technology', count: 580, capacity: 640, color: 'bg-indigo-600' },
    { name: 'Mechanical Engineering', count: 520, capacity: 600, color: 'bg-amber-500' },
    { name: 'Civil Engineering', count: 480, capacity: 600, color: 'bg-emerald-500' },
    { name: 'Electronics & Telecom', count: 545, capacity: 600, color: 'bg-purple-600' },
  ];

  // Recent Activity Log
  const recentActivities = [
    {
      id: 1,
      type: 'admission',
      title: 'New Admission Application Submitted',
      desc: 'Rohit Verma applied for B.Tech in Computer Engineering (Merit Score: 94.2%).',
      time: '18m ago',
      icon: GraduationCap,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      id: 2,
      type: 'attendance',
      title: 'Department Attendance Logged',
      desc: 'Semester V attendance recorded across 14 lectures with 96.4% participation.',
      time: '1h ago',
      icon: CalendarCheck2,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      id: 3,
      type: 'fee',
      title: 'Tuition Fee Payment Recorded',
      desc: 'Receipt #FIT-2026-9021 confirmed for ₹45,000 via Online Net Banking.',
      time: '2h ago',
      icon: Wallet,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      id: 4,
      type: 'exam',
      title: 'Mid-Term Exam Schedule Published',
      desc: 'Autumn 2026 Autonomous Examination datesheet released by Examination Cell.',
      time: '4h ago',
      icon: FileSpreadsheet,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
  ];

  // College Notices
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
    <div className="min-h-screen bg-slate-100/80 flex font-sans text-slate-800 antialiased selection:bg-blue-600 selection:text-white">
      
      {/* 1. LEFT SIDEBAR (Collapsible Drawer on Mobile) */}
      <Sidebar
        activeItem={activeSidebarItem}
        onSelectItem={handleSelectModule}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        activeWorkspace={activeWorkspace}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-72 min-w-0 pb-16 lg:pb-8">
        
        {/* 2. TOP NAVBAR */}
        <Navbar
          pageTitle={activeSidebarLabel}
          userSession={userSession}
          activeWorkspace={activeWorkspace}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          onLogout={onLogout}
          onSwitchWorkspace={onSwitchWorkspace}
          onSelectModule={handleSelectModule}
        />

        {/* Dashboard Body Content */}
        <main className="p-3.5 sm:p-6 lg:p-8 space-y-5 sm:space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Toast Notification Alert */}
          {toastMessage && (
            <div className="p-3.5 sm:p-4 bg-blue-600 text-white rounded-2xl flex items-center justify-between text-xs shadow-lg shadow-blue-600/20 animate-fadeIn">
              <div className="flex items-center space-x-2.5">
                <Sparkles className="w-4 h-4 text-blue-200 flex-shrink-0" />
                <span className="font-semibold">{toastMessage}</span>
              </div>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                className="p-1 hover:bg-white/20 rounded-lg ml-3 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW A: OVERVIEW DASHBOARD */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'dashboard' && (
            <>
              {/* Institution Welcome Banner */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 lg:p-8 border border-slate-200/90 shadow-subtle relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>

                <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80">
                      <Building2 className="w-3.5 h-3.5 text-blue-600" />
                      <span>Flora Institute of Technology, Pune</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500">Affiliated to SPPU, Pune</span>
                    </div>
                    
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
                      Welcome Back, {userSession?.fullName || userSession?.identifier || 'Administrator'}
                    </h2>
                    
                    <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
                      Campus Administrative Overview for <strong>{activeWorkspace?.department || 'Computer Engineering'}</strong> ({activeWorkspace?.branch || 'Main Campus'}). All lecture schedules and departmental records are active.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSelectModule('attendance', 'Attendance Portal')}
                      className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Log Attendance</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectModule('fees', 'Fee & Accounts')}
                      className="flex-1 sm:flex-none px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors shadow-2xs flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Wallet className="w-3.5 h-3.5 text-slate-600" />
                      <span>Fee Ledger</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSelectModule('notices', 'Notice Board')}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Megaphone className="w-3.5 h-3.5" />
                      <span>Publish Circular</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 6 Responsive Summary Stat Cards (2-col mobile, 3-col tablet, 6-col desktop) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
                <StatCard
                  title="Total Students"
                  value="2,845"
                  subtitle="Enrolled in Degrees"
                  icon={GraduationCap}
                  trend="+4.8%"
                  trendType="up"
                  badgeColor="blue"
                  onClick={() => handleSelectModule('students', 'Student Directory')}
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
                  subtitle="Engineering Wings"
                  icon={Building2}
                  trend="All Active"
                  trendType="neutral"
                  badgeColor="purple"
                />
                <StatCard
                  title="Today's Attendance"
                  value="94.2%"
                  subtitle="2,680 in Lectures"
                  icon={CalendarCheck2}
                  trend="+1.2%"
                  trendType="up"
                  badgeColor="emerald"
                  onClick={() => handleSelectModule('attendance', 'Attendance Portal')}
                />
                <StatCard
                  title="Fee Collection"
                  value="₹1.84 Cr"
                  subtitle="86.4% Term Cleared"
                  icon={Wallet}
                  trend="₹28.4L Due"
                  trendType="neutral"
                  badgeColor="amber"
                  onClick={() => handleSelectModule('fees', 'Fee & Accounts')}
                />
                <StatCard
                  title="Upcoming Exams"
                  value="12"
                  subtitle="Mid-Terms in 14d"
                  icon={FileSpreadsheet}
                  trend="Oct 12"
                  trendType="neutral"
                  badgeColor="rose"
                  onClick={() => handleSelectModule('examination', 'Examinations & Marks')}
                />
              </div>

              {/* Overview Analytics (Department Intake & Benchmarks) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                
                {/* Department Enrollment Capacity */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-subtle space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        Departmental Student Intake & Headcount
                      </h3>
                      <p className="text-xs text-slate-500">
                        Active headcount vs approved AICTE capacity for 2026-27
                      </p>
                    </div>
                    <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200/80 w-fit">
                      Total: 2,845 / 3,280
                    </span>
                  </div>

                  <div className="space-y-3.5 pt-1">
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

                {/* Academic Execution Benchmarks */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-subtle flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      Academic Execution Benchmarks
                    </h3>
                    <p className="text-xs text-slate-500">
                      Weekly syllabus coverage and biometric compliance
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Syllabus Covered</span>
                      <div className="text-lg font-extrabold text-blue-600">92.4%</div>
                      <span className="text-[10px] text-slate-500">On-track with SPPU</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lab Practicals</span>
                      <div className="text-lg font-extrabold text-emerald-600">88.5%</div>
                      <span className="text-[10px] text-slate-500">120+ sessions logged</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Faculty Biometric</span>
                      <div className="text-lg font-extrabold text-indigo-600">98.1%</div>
                      <span className="text-[10px] text-slate-500">161 Present today</span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-0.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fee Clearance</span>
                      <div className="text-lg font-extrabold text-purple-600">86.4%</div>
                      <span className="text-[10px] text-slate-500">Autumn receipts cleared</span>
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>All 5 engineering departments operating in compliance.</span>
                  </div>
                </div>

              </div>

              {/* Recent Campus Operations & Official Circulars */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
                
                {/* Operations Activity Log */}
                <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-subtle space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        Campus Operations Log
                      </h3>
                      <p className="text-xs text-slate-500">
                        Real-time chronological administrative feed
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Live Feed
                    </span>
                  </div>

                  <div className="space-y-3 pt-1">
                    {recentActivities.map((act) => {
                      const Icon = act.icon;
                      return (
                        <div
                          key={act.id}
                          className="p-3 sm:p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 transition-all flex items-start space-x-3"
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

                {/* College Notices */}
                <div className="lg:col-span-6 bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-subtle space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        Official Administrative Notices
                      </h3>
                      <p className="text-xs text-slate-500">
                        Institute circulars & exam notifications
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectModule('notices', 'Notice Board')}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                    >
                      <span>View All</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="space-y-3 pt-1">
                    {collegeNotices.map((notice) => (
                      <div
                        key={notice.id}
                        className="p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 transition-all space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-xs font-bold text-slate-800 leading-snug">
                            {notice.title}
                          </h4>
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border whitespace-nowrap ${notice.badgeColor}`}>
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
            </>
          )}

          {/* ========================================================================= */}
          {/* VIEW B: STUDENT DIRECTORY MASTER DATABASE */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'students' && (
            <div className="space-y-5 animate-fadeIn">
              
              {/* Directory Header Card */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200 mb-2">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                    <span>Academic Student Master</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Student Registry & Records
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Manage enrolled student profiles, attendance compliance, GPA metrics, and fee clearance status.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Exporting student directory CSV report...")}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectModule('admissions', 'Admissions')}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Enroll Student</span>
                  </button>
                </div>
              </div>

              {/* Filters & Search Toolbar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-subtle flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                    placeholder="Search by Name, PRN, or Roll No..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="flex-1 sm:flex-none px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-semibold focus:outline-none"
                  >
                    <option value="ALL">All Academic Years</option>
                    <option value="FE">First Year (FE)</option>
                    <option value="SE">Second Year (SE)</option>
                    <option value="TE">Third Year (TE)</option>
                    <option value="BE">Final Year (BE)</option>
                  </select>

                  <select
                    value={selectedDivision}
                    onChange={(e) => setSelectedDivision(e.target.value)}
                    className="flex-1 sm:flex-none px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 font-semibold focus:outline-none"
                  >
                    <option value="ALL">All Divisions</option>
                    <option value="A">Division A</option>
                    <option value="B">Division B</option>
                    <option value="C">Division C</option>
                  </select>
                </div>
              </div>

              {/* Student Table (Responsive on Desktop / Tablet) */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-3.5 px-4 sm:px-6">Student & PRN</th>
                        <th className="py-3.5 px-4">Class / Div</th>
                        <th className="py-3.5 px-4">Attendance</th>
                        <th className="py-3.5 px-4">CGPA</th>
                        <th className="py-3.5 px-4">Fee Status</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {filteredStudents.map((st) => (
                        <tr key={st.prn} className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 sm:px-6">
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold text-xs flex items-center justify-center flex-shrink-0">
                                {st.name.slice(0, 2).toUpperCase()}
                              </div>
                              <div>
                                <div className="font-bold text-slate-800">{st.name}</div>
                                <div className="text-[10px] text-slate-400 font-mono">{st.prn} • {st.roll}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-700">
                            {st.year} - Div {st.div}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`font-bold ${
                                st.attendance >= 75 ? 'text-emerald-600' : 'text-rose-600'
                              }`}
                            >
                              {st.attendance}%
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-800">
                            {st.cgpa}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                                st.fees === 'Cleared'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-amber-50 text-amber-700 border-amber-200'
                              }`}
                            >
                              {st.fees}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                st.status === 'Active'
                                  ? 'bg-blue-50 text-blue-700'
                                  : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {st.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={() => showToast(`Opening profile for ${st.name} (${st.prn})`)}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
                            >
                              View Profile
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredStudents.length === 0 && (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No students match the criteria "{studentSearch}".
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW C: ATTENDANCE PORTAL */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'attendance' && (
            <div className="space-y-5 animate-fadeIn">
              
              {/* Header */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mb-2">
                    <CalendarCheck2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Daily Attendance Registry</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Class Attendance & Biometric Compliance
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Log period-wise lecture attendance, verify defalcation lists, and sync with parent SMS gateway.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markAllAttendance('P')}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                  >
                    Mark All Present
                  </button>
                  <button
                    type="button"
                    onClick={() => markAllAttendance('A')}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Class & Subject Selector Bar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-subtle grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Class & Division
                  </label>
                  <select
                    value={attendanceClass}
                    onChange={(e) => setAttendanceClass(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none"
                  >
                    <option value="TE-COMP-A">TE - Computer Engg (Div A)</option>
                    <option value="TE-COMP-B">TE - Computer Engg (Div B)</option>
                    <option value="SE-COMP-A">SE - Computer Engg (Div A)</option>
                    <option value="BE-COMP-A">BE - Computer Engg (Div A)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Course / Lecture Slot
                  </label>
                  <select
                    value={attendanceSubject}
                    onChange={(e) => setAttendanceSubject(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none"
                  >
                    <option value="CS501 - Data Structures & Algorithms">CS501 - Data Structures & Algorithms</option>
                    <option value="CS502 - Database Management Systems">CS502 - Database Management Systems</option>
                    <option value="CS503 - Computer Networks">CS503 - Computer Networks</option>
                    <option value="CS504 - Theory of Computation">CS504 - Theory of Computation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Session Date
                  </label>
                  <input
                    type="date"
                    value={attendanceDate}
                    onChange={(e) => setAttendanceDate(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-semibold focus:outline-none"
                  />
                </div>
              </div>

              {/* Attendance Grid & Roster */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle p-5 sm:p-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="text-xs font-bold text-slate-800">
                    Student Roster ({attendanceRoster.length} Candidates)
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="flex items-center gap-1 font-semibold text-emerald-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                      Present ({attendanceRoster.filter((s) => s.status === 'P').length})
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-rose-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                      Absent ({attendanceRoster.filter((s) => s.status === 'A').length})
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-amber-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                      Late ({attendanceRoster.filter((s) => s.status === 'L').length})
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {attendanceRoster.map((student) => (
                    <div
                      key={student.roll}
                      onClick={() => toggleAttendanceStatus(student.roll)}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                        student.status === 'P'
                          ? 'bg-emerald-50/70 border-emerald-200 hover:bg-emerald-100/70'
                          : student.status === 'A'
                          ? 'bg-rose-50/70 border-rose-200 hover:bg-rose-100/70'
                          : 'bg-amber-50/70 border-amber-200 hover:bg-amber-100/70'
                      }`}
                    >
                      <div>
                        <div className="text-[10px] font-bold text-slate-400 font-mono">
                          Roll #{student.roll} • {student.prn}
                        </div>
                        <div className="text-xs font-bold text-slate-900 mt-0.5">
                          {student.name}
                        </div>
                      </div>

                      <div
                        className={`w-8 h-8 rounded-xl font-extrabold text-xs flex items-center justify-center border shadow-xs ${
                          student.status === 'P'
                            ? 'bg-emerald-600 text-white border-emerald-500'
                            : student.status === 'A'
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-amber-500 text-white border-amber-400'
                        }`}
                      >
                        {student.status}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="button"
                    onClick={() => showToast("Attendance record submitted & synchronized successfully!")}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>Submit & Lock Attendance Record</span>
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW D: FEE & ACCOUNTS LEDGER */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'fees' && (
            <div className="space-y-5 animate-fadeIn">
              
              {/* Header */}
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 mb-2">
                    <Wallet className="w-3.5 h-3.5 text-purple-600" />
                    <span>Institutional Accounts & Finance</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Fee Collection & Term Ledger
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Manage tuition fee invoices, scholarship reimbursements, and autonomous exam fee collections.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Generating Accounts Reconciliation PDF...")}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Audit Report</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => showToast("Fee Receipt Generation modal ready.")}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Record Payment</span>
                  </button>
                </div>
              </div>

              {/* 4 Financial Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Billed</span>
                  <div className="text-xl font-extrabold text-slate-900">₹3.42 Cr</div>
                  <span className="text-[11px] text-slate-500">2026-27 Academic Term</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Collected</span>
                  <div className="text-xl font-extrabold text-emerald-600">₹2.95 Cr</div>
                  <span className="text-[11px] text-emerald-700 font-semibold">86.2% Cleared</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Outstanding</span>
                  <div className="text-xl font-extrabold text-amber-600">₹47.2 Lakhs</div>
                  <span className="text-[11px] text-amber-700 font-semibold">Installment reminders sent</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Scholarships</span>
                  <div className="text-xl font-extrabold text-blue-600">₹62.5 Lakhs</div>
                  <span className="text-[11px] text-slate-500">MahaDBT & AICTE waived</span>
                </div>
              </div>

              {/* Transactions Ledger */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-800">
                  Recent Verified Fee Transactions
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-3 px-3">Receipt No</th>
                        <th className="py-3 px-3">Student Name & PRN</th>
                        <th className="py-3 px-3">Amount</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">Mode</th>
                        <th className="py-3 px-3">Date</th>
                        <th className="py-3 px-3 text-right">Invoice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { no: 'FIT-2026-9021', name: 'Aarav Sharma', prn: 'FIT2026001', amt: '₹45,000', cat: 'Tuition Fee (Term 1)', mode: 'Net Banking', date: 'Aug 30, 2026' },
                        { no: 'FIT-2026-9020', name: 'Ananya Deshmukh', prn: 'FIT2026002', amt: '₹55,000', cat: 'Development Fee', mode: 'UPI / QR', date: 'Aug 29, 2026' },
                        { no: 'FIT-2026-9019', name: 'Pooja Gaikwad', prn: 'FIT2026006', amt: '₹42,000', cat: 'Hostel & Mess', mode: 'NEFT', date: 'Aug 29, 2026' },
                        { no: 'FIT-2026-9018', name: 'Vikram Joshi', prn: 'FIT2026005', amt: '₹2,500', cat: 'Exam Fee', mode: 'Debit Card', date: 'Aug 28, 2026' },
                      ].map((tx) => (
                        <tr key={tx.no} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-mono font-bold text-blue-700">{tx.no}</td>
                          <td className="py-3 px-3">
                            <div className="font-bold text-slate-800">{tx.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{tx.prn}</div>
                          </td>
                          <td className="py-3 px-3 font-bold text-slate-900">{tx.amt}</td>
                          <td className="py-3 px-3 text-slate-600">{tx.cat}</td>
                          <td className="py-3 px-3 text-slate-500">{tx.mode}</td>
                          <td className="py-3 px-3 text-slate-400">{tx.date}</td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => showToast(`Downloading receipt ${tx.no}...`)}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-800"
                            >
                              Download PDF
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW E: TIMETABLE & CLASS SCHEDULES */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'timetable' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200 mb-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Academic Master Schedule</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Weekly Class Timetable & Lab Allocations
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    View daily lecture slots, classroom numbers, and faculty workload distributions for <strong>Computer Engineering</strong>.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Printing timetable for Computer Engg...")}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-300 transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Schedule</span>
                  </button>
                </div>
              </div>

              {/* Day Selector Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedTimetableDay(day)}
                    className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      selectedTimetableDay === day
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {/* Schedule Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { time: '09:00 AM - 10:00 AM', subject: 'Data Structures & Algorithms', faculty: 'Dr. V. Kulkarni', room: 'Classroom 302', type: 'Lecture' },
                  { time: '10:00 AM - 11:00 AM', subject: 'Database Management Systems', faculty: 'Prof. S. Patil', room: 'Classroom 302', type: 'Lecture' },
                  { time: '11:15 AM - 01:15 PM', subject: 'Advanced Programming Lab', faculty: 'Prof. R. Deshmukh', room: 'Lab 405 (Floor 4)', type: 'Practical Lab' },
                  { time: '02:00 PM - 03:00 PM', subject: 'Theory of Computation', faculty: 'Dr. A. Sharma', room: 'Classroom 302', type: 'Lecture' },
                ].map((slot, idx) => (
                  <div key={idx} className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-subtle space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                        {slot.type}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400 font-mono">
                        {slot.time}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-extrabold text-slate-900">{slot.subject}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{slot.faculty}</p>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                      <span className="flex items-center gap-1 font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {slot.room}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        Confirmed
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW F: EXAMINATIONS & MARKS CELL */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'examination' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 mb-2">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-amber-600" />
                    <span>Autonomous Examination Cell</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Examinations, Hall Tickets & Grade Sheets
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Autumn 2026 Mid-Semester & End-Semester autonomous schedules and evaluation entries.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast("Bulk Hall Tickets Generated successfully.")}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Generate Hall Tickets</span>
                  </button>
                </div>
              </div>

              {/* Datesheet Table */}
              <div className="bg-white rounded-3xl border border-slate-200/90 shadow-subtle p-5 sm:p-6 space-y-4">
                <h3 className="text-sm font-bold text-slate-800">
                  Autumn 2026 Mid-Semester Timetable
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200/80 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        <th className="py-3 px-3">Course Code</th>
                        <th className="py-3 px-3">Course Title</th>
                        <th className="py-3 px-3">Exam Date</th>
                        <th className="py-3 px-3">Time Slot</th>
                        <th className="py-3 px-3">Room / Hall</th>
                        <th className="py-3 px-3 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { code: 'CS501', title: 'Data Structures & Algorithms', date: 'Oct 12, 2026', time: '10:00 AM - 12:00 PM', hall: 'Exam Hall 1 (Wing A)', status: 'Scheduled' },
                        { code: 'CS502', title: 'Database Management Systems', date: 'Oct 14, 2026', time: '10:00 AM - 12:00 PM', hall: 'Exam Hall 1 (Wing A)', status: 'Scheduled' },
                        { code: 'CS503', title: 'Computer Networks', date: 'Oct 16, 2026', time: '10:00 AM - 12:00 PM', hall: 'Exam Hall 2 (Wing B)', status: 'Scheduled' },
                        { code: 'CS504', title: 'Theory of Computation', date: 'Oct 19, 2026', time: '10:00 AM - 12:00 PM', hall: 'Exam Hall 1 (Wing A)', status: 'Scheduled' },
                      ].map((ex) => (
                        <tr key={ex.code} className="hover:bg-slate-50">
                          <td className="py-3 px-3 font-mono font-bold text-blue-700">{ex.code}</td>
                          <td className="py-3 px-3 font-bold text-slate-800">{ex.title}</td>
                          <td className="py-3 px-3 font-semibold text-slate-700">{ex.date}</td>
                          <td className="py-3 px-3 text-slate-500 font-mono">{ex.time}</td>
                          <td className="py-3 px-3 text-slate-600">{ex.hall}</td>
                          <td className="py-3 px-3 text-right">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                              {ex.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW G: NOTICES & CIRCULARS */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'notices' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 mb-2">
                    <Megaphone className="w-3.5 h-3.5 text-rose-600" />
                    <span>Campus Circulars & Broadcasts</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Official College Notice Board
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Broadcast institutional notifications, exam datesheets, and holiday memos to faculty and students.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => showToast("Notice composer form initialized.")}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/20 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Draft New Notice</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {collegeNotices.map((n) => (
                  <div key={n.id} className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-subtle space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${n.badgeColor}`}>
                          {n.priority}
                        </span>
                        <span className="text-[10px] text-slate-400">{n.date}</span>
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 leading-snug">{n.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{n.desc}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400">Category: <strong className="text-slate-700">{n.category}</strong></span>
                      <button
                        type="button"
                        onClick={() => showToast(`Opening document for: ${n.title}`)}
                        className="font-bold text-blue-600 hover:underline"
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW H: ADMISSIONS DESK & OTHER MODULES */}
          {/* ========================================================================= */}
          {activeSidebarItem === 'admissions' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/90 shadow-subtle flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 mb-2">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Admissions & Merit Cell 2026-27</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    Candidate Merit & Seat Allocation Portal
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Track CAP round seat confirmations, document verification status, and branch allotment letters.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Applications</span>
                  <div className="text-xl font-extrabold text-blue-600">1,420</div>
                  <span className="text-[10px] text-slate-500">MHT-CET / JEE</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Verified</span>
                  <div className="text-xl font-extrabold text-emerald-600">1,180</div>
                  <span className="text-[10px] text-emerald-700 font-semibold">Docs Verified</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Allotted</span>
                  <div className="text-xl font-extrabold text-purple-600">890</div>
                  <span className="text-[10px] text-slate-500">CAP Round II</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-subtle space-y-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Confirmed</span>
                  <div className="text-xl font-extrabold text-indigo-600">720</div>
                  <span className="text-[10px] text-indigo-700 font-semibold">Fees Paid</span>
                </div>
              </div>
            </div>
          )}

          {/* FALLBACK FOR OTHER MODULES */}
          {!['dashboard', 'students', 'attendance', 'fees', 'timetable', 'examination', 'notices', 'admissions'].includes(activeSidebarItem) && (
            <div className="bg-white rounded-3xl p-8 border border-slate-200/90 shadow-subtle text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 mx-auto flex items-center justify-center">
                <Layers className="w-8 h-8" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h3 className="text-xl font-bold text-slate-900">
                  {activeSidebarLabel} Module
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  The {activeSidebarLabel} module is configured with role-based policies for Flora Institute of Technology, Pune.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectModule('dashboard', 'Dashboard')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white shadow-md shadow-blue-600/20"
              >
                Return to Overview Dashboard
              </button>
            </div>
          )}

          {/* RBAC Architecture Notice Pill */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50 to-slate-50 border border-blue-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-700">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 rounded-xl bg-blue-600 text-white shadow-xs">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-900">Flora Institute of Technology, Pune — CAS Enterprise ERP</span>
                <span className="hidden sm:inline text-slate-500 ml-1">
                  • Connected to SPPU Autonomous Academic Engine & Biometric Cloud
                </span>
              </div>
            </div>
            <span className="text-[10px] font-bold text-blue-700 bg-white px-2.5 py-1 rounded-full border border-blue-200 shadow-2xs whitespace-nowrap">
              v1.0 Production
            </span>
          </div>

        </main>
      </div>

      {/* 4. MOBILE BOTTOM NAVIGATION (Quick thumb reach on phones) */}
      <MobileBottomNav
        activeItem={activeSidebarItem}
        onSelectItem={handleSelectModule}
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
      />

    </div>
  );
}
