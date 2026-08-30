# Flora Institute of Technology, Pune
## College Administrative System (CAS) - Backend API

Modular monolith backend API server built with **Node.js, Express.js, PostgreSQL, JWT, and bcrypt** to power the College Administrative System for **Flora Institute of Technology, Pune**.

---

### Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL (`pg`) with connection pooling & hybrid fallback
- **Authentication**: JSON Web Tokens (`jsonwebtoken`)
- **Password Hashing**: `bcryptjs`
- **Environment**: `dotenv`
- **CORS**: `cors`

---

### Quick Start

1. Navigate to the backend directory:
   ```bash
   cd ERPFIT/backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Server runs at **`http://localhost:5000`**. Health check: **`http://localhost:5000/api/health`**.

---

### Environment Variables (`.env`)

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | HTTP Server port |
| `NODE_ENV` | `development` | Runtime environment |
| `JWT_SECRET` | *(secret key)* | Cryptographic key for signing JWTs |
| `JWT_EXPIRES_IN` | `7d` | Token expiration duration |
| `DB_HOST` | `localhost` | PostgreSQL host |
| `DB_PORT` | `5432` | PostgreSQL port |
| `DB_NAME` | `fit_cas_db` | Database name |
| `DB_USER` | `postgres` | Database user |
| `DB_PASSWORD` | `postgres` | Database password |

---

### API Endpoints Reference

#### 1. Health Check
- **`GET /api/health`**
  - Response: Server status, timestamp, and institute metadata.

#### 2. Authentication (`/api/auth`)
- **`POST /api/auth/register`**
  - Body:
    ```json
    {
      "fullName": "Harshal Sharma",
      "email": "harshal@florainstitute.edu.in",
      "mobile": "9876543210",
      "password": "Password@123",
      "accountType": "Student"
    }
    ```
  - Allowed `accountType`: `Student`, `Faculty`, `Administrative Staff`.
  - Response: `201 Created` with user object and JWT token.

- **`POST /api/auth/login`**
  - Body:
    ```json
    {
      "email": "admin@florainstitute.edu.in",
      "password": "Admin@123"
    }
    ```
  - Response: `200 OK` with user profile, assigned RBAC roles, and signed JWT token.

- **`POST /api/auth/forgot-password`**
  - Body: `{"email": "admin@florainstitute.edu.in"}`
  - Response: Generates password reset token.

- **`POST /api/auth/reset-password`**
  - Body: `{"token": "<reset_token>", "newPassword": "NewSecurePassword@123"}`

- **`GET /api/auth/me`** *(Protected)*
  - Header: `Authorization: Bearer <jwt_token>`
  - Response: Returns verified authenticated user payload.

#### 3. Workspace Selection (`/api/workspace`)
- **`GET /api/workspace/organizations`**
  - Returns: *Flora Institute of Technology, Pune*.
- **`GET /api/workspace/branches`**
  - Returns: *Main Campus*, *Pune Campus*.
- **`GET /api/workspace/departments`**
  - Returns: *Computer Engineering*, *Information Technology*, *Mechanical Engineering*, *Civil Engineering*, *Electronics*.
- **`GET /api/workspace/academic-years`**
  - Returns: *2026-27 (Active)*, *2025-26*, *2024-25*.
- **`POST /api/workspace/select`**
  - Body:
    ```json
    {
      "organization": "Flora Institute of Technology, Pune",
      "branch": "Main Campus",
      "department": "Computer Engineering",
      "academicYear": "2026-27"
    }
    ```

#### 4. Main Dashboard (`/api/dashboard`) *(Protected)*
- **`GET /api/dashboard`**
  - Header: `Authorization: Bearer <jwt_token>`
  - Returns:
    - **6 Metric Stat Cards** (*Total Students, Faculty, Departments, Attendance, Fee Collection, Upcoming Exams*)
    - **Department Enrollment Breakdown**
    - **Academic Lecture & Lab Performance Metrics**
    - **Recent Campus Activities Feed**
    - **Official College Notices**

---

### Database Architecture (`src/db/schema.sql`)
1. `organizations` — Institutional identity & code.
2. `branches` — Campus branches.
3. `departments` — Academic departments & intake capacities.
4. `academic_years` — Academic terms.
5. `roles` — 11 Enterprise RBAC roles (*Organization Head, Super Admin, Admin, HOD, Faculty, Examination Cell, Accounts, HR, Librarian, Student, Parent*).
6. `users` — User credentials, bcrypt password hashes, and account types.
7. `user_roles` — RBAC mapping.
8. `user_workspaces` — User active workspace context.
9. `notices` — Broadcasted circulars.
10. `activities` — Chronological administrative logs.
