# Flora Institute of Technology, Pune
## College Administrative System (CAS) - ERPFIT

An enterprise-grade College Administrative System (CAS) built for **Flora Institute of Technology, Pune**.

---

### Repository Architecture

```
ERPFIT/
├── frontend/             # React + Vite + Tailwind CSS client application
│   ├── src/
│   │   ├── components/   # Reusable UI components (Sidebar, Navbar, StatCard)
│   │   └── pages/        # Auth, Setup & Dashboard views
│   ├── index.html
│   └── package.json
│
├── backend/              # Backend API server & business logic (Node/Express/Python/Java)
│   └── README.md
│
├── database/             # Database schemas, migrations & ER diagrams
│   └── README.md
│
└── .gitignore            # Root git ignore rules
```

---

### Getting Started (Frontend)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Access the web app at `http://localhost:5173`.
