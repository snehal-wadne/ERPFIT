# Flora Institute of Technology, Pune
## College Administrative System (CAS) - Frontend

This is the frontend client for **Flora Institute of Technology, Pune** — College Administrative System (CAS), designed with an executive, modern light-theme user interface built using React, Vite, Tailwind CSS, and Lucide Icons.

---

### Project Structure
```
ERPFIT/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   └── StatCard.jsx              # Reusable metric card component
│   │   │   └── layout/
│   │   │       ├── Navbar.jsx                # Executive top navigation bar
│   │   │       └── Sidebar.jsx               # Modular 14-module sidebar (RBAC-ready)
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx                 # FIT Pune CAS Login Page (Page 2)
│   │   │   │   └── Signup.jsx                # FIT Pune CAS Sign Up Page (Page 1)
│   │   │   ├── dashboard/
│   │   │   │   └── Dashboard.jsx             # FIT Pune CAS Main Dashboard (Page 4)
│   │   │   └── setup/
│   │   │       └── WorkspaceSelection.jsx    # FIT Pune CAS Workspace Selection (Page 3)
│   │   ├── App.jsx                           # Central application router & state
│   │   ├── index.css                         # Global styles & Tailwind CSS
│   │   └── main.jsx                          # React DOM entry
│   ├── index.html                            # Branded HTML entry point
│   ├── package.json                          # Dependencies & scripts
│   ├── postcss.config.js                     # PostCSS configuration
│   ├── tailwind.config.js                    # Tailwind configuration
│   └── vite.config.js                        # Vite configuration
└── backend/ (reserved for backend services)
```

---

### Getting Started

1. Navigate to the frontend directory:
   ```powershell
   cd c:\Users\Harshal\OneDrive\Desktop\ERPFIT\frontend
   ```

2. Install dependencies:
   ```powershell
   npm install
   ```

3. Start the development server:
   ```powershell
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

### Application Workflow

1. **Page 1: Sign Up (`src/pages/auth/Signup.jsx`)**
   - Public account registration restricted to `Student`, `Faculty`, and `Administrative Staff`.
   - Client-grade validation and show/hide password toggles.

2. **Page 2: Login (`src/pages/auth/Login.jsx`)**
   - Executive sign-in with Email / Student or Employee ID, password validation, and remember me.

3. **Page 3: Workspace Selection (`src/pages/setup/WorkspaceSelection.jsx`)**
   - Configures active campus context (Organization, Branch, Department, Academic Year).

4. **Page 4: Main Dashboard (`src/pages/dashboard/Dashboard.jsx`)**
   - **Sidebar**: 14 CAS modules (Dashboard, Admissions, Students, Attendance, Examination, Fees, Library, Hostel, Transport, HR & Payroll, Timetable, Notices, Reports, Administration) with RBAC role metadata.
   - **Navbar**: Active workspace context badge, real-time alert notifications dropdown, user profile dropdown, and logout.
   - **Stat Cards**: Total Students, Faculty & Staff, Departments, Today's Attendance, Fee Collection, Upcoming Exams.
   - **Visual Analytics**: Departmental enrollment progress bars, academic lecture coverage, and lab utilization meters.
   - **Recent Activity & Notices**: Chronological administrative feed and broadcasted college notices.
