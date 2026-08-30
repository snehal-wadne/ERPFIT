const db = require('../config/db');

// GET /api/dashboard (Protected via JWT)
const getDashboardData = async (req, res, next) => {
  try {
    const user = req.user;

    // 1. Summary Metric Statistics
    const stats = {
      totalStudents: {
        value: '2,845',
        numeric: 2845,
        trend: '+4.8%',
        trendType: 'up',
        label: 'Enrolled in Degree Programs',
      },
      faculty: {
        value: '164',
        numeric: 164,
        trend: '+2 New',
        trendType: 'up',
        label: '98% Active Today',
      },
      departments: {
        value: '5',
        numeric: 5,
        trend: 'All Operational',
        trendType: 'neutral',
        label: 'Engineering & Tech Wings',
      },
      todayAttendance: {
        value: '94.2%',
        numeric: 94.2,
        trend: '+1.2%',
        trendType: 'up',
        label: '2,680 Present in Lectures',
      },
      feeCollection: {
        value: '₹1.84 Cr',
        collectedPercentage: 86.4,
        pendingAmount: '₹28.4L',
        trend: '86.4% Cleared',
        trendType: 'neutral',
        label: 'Autumn 2026-27 Receipts',
      },
      upcomingExams: {
        value: '12',
        numeric: 12,
        trend: 'Oct 12 Start',
        trendType: 'neutral',
        label: 'Mid-Terms in 14 Days',
      },
    };

    // 2. Departmental Enrollment Breakdown
    const departmentEnrollment = [
      { name: 'Computer Engineering', count: 720, capacity: 800, color: 'bg-blue-600' },
      { name: 'Information Technology', count: 580, capacity: 640, color: 'bg-indigo-600' },
      { name: 'Mechanical Engineering', count: 520, capacity: 600, color: 'bg-amber-500' },
      { name: 'Civil Engineering', count: 480, capacity: 600, color: 'bg-emerald-500' },
      { name: 'Electronics', count: 545, capacity: 600, color: 'bg-purple-600' },
    ];

    // 3. Academic Execution Benchmarks
    const academicMetrics = {
      lectureCoverage: '92.4%',
      labUtilization: '88.5%',
      facultyBiometricAttendance: '98.1%',
      feeClearanceRate: '86.4%',
    };

    // 4. Fetch or provide Notices
    let notices = [];
    if (db.getIsConnected()) {
      const noticeRes = await db.query(
        'SELECT id, title, description, category, priority, created_at FROM notices ORDER BY id DESC LIMIT 5'
      );
      notices = noticeRes.rows;
    } else {
      notices = db.inMemoryStore.notices;
    }

    // 5. Fetch or provide Recent Activities
    let activities = [];
    if (db.getIsConnected()) {
      const actRes = await db.query(
        'SELECT id, activity_type, title, description, created_at FROM activities ORDER BY id DESC LIMIT 5'
      );
      activities = actRes.rows;
    } else {
      activities = db.inMemoryStore.activities;
    }

    // Retrieve active workspace session if saved
    const activeWorkspace = db.inMemoryStore.user_workspaces[user?.id] || {
      organization: 'Flora Institute of Technology, Pune',
      branch: 'Main Campus',
      department: 'Computer Engineering',
      academicYear: '2026-27',
    };

    return res.status(200).json({
      success: true,
      data: {
        user: {
          id: user.id,
          fullName: user.full_name,
          email: user.email,
          accountType: user.account_type,
          roles: user.roles,
        },
        workspace: activeWorkspace,
        stats,
        departmentEnrollment,
        academicMetrics,
        notices,
        recentActivities: activities,
        serverTime: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardData,
};
