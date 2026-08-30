-- Initial Seed Data for Flora Institute of Technology (CAS)
-- Copied from backend/src/db/seed.sql

INSERT INTO organizations (name, code, address, city, state)
VALUES ('Flora Institute of Technology, Pune', 'FIT-PUNE', 'Flora Campus, Pune-Lavasa Road, Pune, Maharashtra 412107', 'Pune', 'Maharashtra')
ON CONFLICT (code) DO NOTHING;

INSERT INTO branches (organization_id, name, code, location)
SELECT id, 'Main Campus', 'MAIN', 'Pune - Main Academic Hub' FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

INSERT INTO branches (organization_id, name, code, location)
SELECT id, 'Pune Campus', 'PUNE-TECH', 'Pune - Technology Park Wing' FROM organizations WHERE code = 'FIT-PUNE'
ON CONFLICT DO NOTHING;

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

INSERT INTO academic_years (year_code, is_active, start_date, end_date)
VALUES 
    ('2026-27', TRUE, '2026-07-01', '2027-06-30'),
    ('2025-26', FALSE, '2025-07-01', '2026-06-30'),
    ('2024-25', FALSE, '2024-07-01', '2025-06-30')
ON CONFLICT (year_code) DO NOTHING;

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
