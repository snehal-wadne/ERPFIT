-- =============================================================================
-- Flora Institute of Technology, Pune
-- College Administrative System (CAS) - Initial Seed Data
-- =============================================================================

-- 1. Insert Default Organization
INSERT INTO organizations (name, code, address, city, state)
VALUES ('Flora Institute of Technology, Pune', 'FIT-PUNE', 'Flora Campus, Pune-Lavasa Road, Pune, Maharashtra 412107', 'Pune', 'Maharashtra')
ON CONFLICT (code) DO NOTHING;

-- 2. Insert Branches
INSERT INTO branches (organization_id, name, code, location)
SELECT id, 'Main Campus', 'MAIN', 'Pune - Main Academic Hub' FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO branches (organization_id, name, code, location)
SELECT id, 'Pune Campus', 'PUNE-TECH', 'Pune - Technology Park Wing' FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

-- 3. Insert Departments for Main Campus
INSERT INTO departments (branch_id, name, code, intake_capacity)
SELECT b.id, d.name, d.code, d.intake_capacity
FROM branches b
CROSS JOIN (
    VALUES 
        ('Computer Engineering', 'COMP', 120),
        ('Information Technology', 'IT', 120),
        ('Mechanical Engineering', 'MECH', 60),
        ('Civil Engineering', 'CIVIL', 60),
        ('Electronics', 'ELEC', 60)
) AS d(name, code, intake_capacity)
WHERE b.code = 'MAIN'
ON CONFLICT DO NOTHING;

-- 4. Insert Academic Years
INSERT INTO academic_years (year_code, is_active, start_date, end_date)
VALUES 
    ('2026-27', TRUE, '2026-07-01', '2027-06-30'),
    ('2025-26', FALSE, '2025-07-01', '2026-06-30'),
    ('2024-25', FALSE, '2024-07-01', '2025-06-30')
ON CONFLICT (year_code) DO NOTHING;

-- 5. Insert Enterprise RBAC Roles
INSERT INTO roles (name, description, is_system_role)
VALUES
    ('Organization Head', 'Executive governance & institutional leadership', TRUE),
    ('Super Admin', 'Full system configuration & root administrative control', TRUE),
    ('Admin', 'Campus-wide operational & user management privileges', TRUE),
    ('HOD', 'Departmental management, curriculum & faculty supervision', TRUE),
    ('Faculty', 'Coursework, lecture attendance, grading & student records', TRUE),
    ('Examination Cell', 'Semester examination scheduling, results & transcripts', TRUE),
    ('Accounts', 'Fee collection, payroll verification & financial audits', TRUE),
    ('HR', 'Staff records, recruitment & faculty attendance payroll', TRUE),
    ('Librarian', 'Library resource cataloging & RFID circulation management', TRUE),
    ('Student', 'Personal course registration, attendance & exam portal', TRUE),
    ('Parent', 'Academic oversight for linked enrolled student profile', TRUE)
ON CONFLICT (name) DO NOTHING;

-- 6. Insert Default Seed Notices
INSERT INTO notices (organization_id, title, description, category, priority)
SELECT id, 'Submission of Final Year Project Synopses', 'All 8th semester engineering teams must submit project abstracts to respective HODs by Sep 15.', 'Academic', 'High Priority'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO notices (organization_id, title, description, category, priority)
SELECT id, 'AICTE National Hackathon Registration Open', 'Inter-collegiate hackathon teams can register through the CAS Student Portal until Sep 10.', 'Events', 'General Notice'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO notices (organization_id, title, description, category, priority)
SELECT id, 'Central Library RFID Digital Kiosks Go Live', 'Self-checkout and return automated RFID kiosks are now operational across 3 floors.', 'Campus Facilities', 'Update'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

-- 7. Insert Default Seed Activities
INSERT INTO activities (organization_id, activity_type, title, description)
SELECT id, 'admission', 'New Admission Application Submitted', 'Rohit Verma applied for B.Tech in Computer Engineering (Merit Score: 94.2%).'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO activities (organization_id, activity_type, title, description)
SELECT id, 'attendance', 'Department Attendance Logged', 'Semester V attendance recorded across 14 lectures with 96.4% participation.'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO activities (organization_id, activity_type, title, description)
SELECT id, 'fee', 'Tuition Fee Payment Recorded', 'Receipt #FIT-2026-9021 confirmed for ₹45,000 via Online Net Banking.'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO activities (organization_id, activity_type, title, description)
SELECT id, 'exam', 'Mid-Term Exam Schedule Published', 'Autumn 2026 Autonomous Examination datesheet released by Examination Cell.'
FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;
