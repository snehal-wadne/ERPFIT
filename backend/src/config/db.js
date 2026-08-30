const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const config = require('./env');

let isConnected = false;

// Create PostgreSQL connection pool
const pool = new Pool({
  host: config.DB.host,
  port: config.DB.port,
  database: config.DB.database,
  user: config.DB.user,
  password: config.DB.password,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 3000,
});

// Fallback in-memory data store when PostgreSQL server is initializing or not connected
const inMemoryStore = {
  users: [
    {
      id: 1,
      full_name: 'Dr. Harshal Sharma',
      email: 'admin@florainstitute.edu.in',
      mobile: '9876543210',
      // bcrypt hash for password "Admin@123"
      password_hash: '$2a$10$w8T0M4j6lJ47e2m0e45hV.1u90mR3pGZzF4.v5/J2H8I1eP5mG6fS',
      account_type: 'Administrative Staff',
      roles: ['Admin', 'Super Admin'],
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: 2,
      full_name: 'Prof. Rajesh Kulkarni',
      email: 'rajesh.k@florainstitute.edu.in',
      mobile: '9822012345',
      password_hash: '$2a$10$w8T0M4j6lJ47e2m0e45hV.1u90mR3pGZzF4.v5/J2H8I1eP5mG6fS',
      account_type: 'Faculty',
      roles: ['Faculty', 'HOD'],
      is_active: true,
      created_at: new Date().toISOString(),
    },
    {
      id: 3,
      full_name: 'Snehal Wadne',
      email: 'snehal.w@florainstitute.edu.in',
      mobile: '9765432100',
      password_hash: '$2a$10$w8T0M4j6lJ47e2m0e45hV.1u90mR3pGZzF4.v5/J2H8I1eP5mG6fS',
      account_type: 'Student',
      roles: ['Student'],
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ],
  organizations: [
    {
      id: 1,
      name: 'Flora Institute of Technology, Pune',
      code: 'FIT-PUNE',
      address: 'Flora Campus, Pune-Lavasa Road, Pune, Maharashtra 412107',
      city: 'Pune',
      state: 'Maharashtra',
      is_active: true,
    },
  ],
  branches: [
    {
      id: 1,
      organization_id: 1,
      name: 'Main Campus',
      code: 'MAIN',
      location: 'Pune - Main Academic Hub',
      is_active: true,
    },
    {
      id: 2,
      organization_id: 1,
      name: 'Pune Campus',
      code: 'PUNE-TECH',
      location: 'Pune - Technology Park Wing',
      is_active: true,
    },
  ],
  departments: [
    { id: 1, branch_id: 1, name: 'Computer Engineering', code: 'COMP', intake_capacity: 120, is_active: true },
    { id: 2, branch_id: 1, name: 'Information Technology', code: 'IT', intake_capacity: 120, is_active: true },
    { id: 3, branch_id: 1, name: 'Mechanical Engineering', code: 'MECH', intake_capacity: 60, is_active: true },
    { id: 4, branch_id: 1, name: 'Civil Engineering', code: 'CIVIL', intake_capacity: 60, is_active: true },
    { id: 5, branch_id: 1, name: 'Electronics', code: 'ELEC', intake_capacity: 60, is_active: true },
  ],
  academic_years: [
    { id: 1, year_code: '2026-27', is_active: true, start_date: '2026-07-01', end_date: '2027-06-30' },
    { id: 2, year_code: '2025-26', is_active: false, start_date: '2025-07-01', end_date: '2026-06-30' },
    { id: 3, year_code: '2024-25', is_active: false, start_date: '2024-07-01', end_date: '2025-06-30' },
  ],
  roles: [
    { id: 1, name: 'Organization Head', description: 'Executive governance & institutional leadership' },
    { id: 2, name: 'Super Admin', description: 'Full system configuration & root administrative control' },
    { id: 3, name: 'Admin', description: 'Campus-wide operational & user management privileges' },
    { id: 4, name: 'HOD', description: 'Departmental management, curriculum & faculty supervision' },
    { id: 5, name: 'Faculty', description: 'Coursework, lecture attendance, grading & student records' },
    { id: 6, name: 'Examination Cell', description: 'Semester examination scheduling, results & transcripts' },
    { id: 7, name: 'Accounts', description: 'Fee collection, payroll verification & financial audits' },
    { id: 8, name: 'HR', description: 'Staff records, recruitment & faculty attendance payroll' },
    { id: 9, name: 'Librarian', description: 'Library resource cataloging & RFID circulation management' },
    { id: 10, name: 'Student', description: 'Personal course registration, attendance & exam portal' },
    { id: 11, name: 'Parent', description: 'Academic oversight for linked enrolled student profile' },
  ],
  notices: [
    {
      id: 1,
      title: 'Submission of Final Year Project Synopses',
      description: 'All 8th semester engineering teams must submit project abstracts to respective HODs by Sep 15.',
      category: 'Academic',
      priority: 'High Priority',
      date: 'Aug 30, 2026',
    },
    {
      id: 2,
      title: 'AICTE National Hackathon Registration Open',
      description: 'Inter-collegiate hackathon teams can register through the CAS Student Portal until Sep 10.',
      category: 'Events',
      priority: 'General Notice',
      date: 'Aug 28, 2026',
    },
    {
      id: 3,
      title: 'Central Library RFID Digital Kiosks Go Live',
      description: 'Self-checkout and return automated RFID kiosks are now operational across 3 floors.',
      category: 'Campus Facilities',
      priority: 'Update',
      date: 'Aug 26, 2026',
    },
  ],
  activities: [
    {
      id: 1,
      activity_type: 'admission',
      title: 'New Admission Application Submitted',
      description: 'Rohit Verma applied for B.Tech in Computer Engineering (Merit Score: 94.2%).',
      time: '18 minutes ago',
    },
    {
      id: 2,
      activity_type: 'attendance',
      title: 'Department Attendance Logged',
      description: 'Semester V attendance recorded across 14 lectures with 96.4% participation.',
      time: '1 hour ago',
    },
    {
      id: 3,
      activity_type: 'fee',
      title: 'Tuition Fee Payment Recorded',
      description: 'Receipt #FIT-2026-9021 confirmed for ₹45,000 via Online Net Banking.',
      time: '2 hours ago',
    },
    {
      id: 4,
      activity_type: 'exam',
      title: 'Mid-Term Exam Schedule Published',
      description: 'Autumn 2026 Autonomous Examination datesheet released by Examination Cell.',
      time: '4 hours ago',
    },
  ],
  user_workspaces: {},
};

// Initialize database schema and seeds if connected
const initDatabase = async () => {
  try {
    const client = await pool.connect();
    isConnected = true;
    console.log(`[Database] Connected to PostgreSQL at ${config.DB.host}:${config.DB.port}/${config.DB.database}`);

    const schemaSqlPath = path.join(__dirname, '../db/schema.sql');
    const seedSqlPath = path.join(__dirname, '../db/seed.sql');

    if (fs.existsSync(schemaSqlPath)) {
      const schemaSql = fs.readFileSync(schemaSqlPath, 'utf8');
      await client.query(schemaSql);
      console.log('[Database] Schema verified and updated.');
    }

    if (fs.existsSync(seedSqlPath)) {
      const seedSql = fs.readFileSync(seedSqlPath, 'utf8');
      await client.query(seedSql);
      console.log('[Database] Initial seed data synchronized.');
    }

    client.release();
  } catch (err) {
    isConnected = false;
    console.warn(`[Database] PostgreSQL notice: ${err.message}`);
    console.log('[Database] Running in resilient hybrid mode. In-memory data store is active for all CAS endpoints.');
  }
};

// Execute query against PostgreSQL pool with in-memory fallback
const query = async (text, params) => {
  if (isConnected) {
    try {
      return await pool.query(text, params);
    } catch (err) {
      console.error('[Database Query Error]', err.message);
      throw err;
    }
  }
  return null;
};

module.exports = {
  pool,
  query,
  initDatabase,
  getIsConnected: () => isConnected,
  inMemoryStore,
};
