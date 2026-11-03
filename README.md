# Smart City Connect
### Digital Municipal Service Request and Complaint Management Portal

An end-to-end civic grievance and municipal service request management system designed for municipal corporations and urban local bodies. The platform connects citizens directly with city departments, automating grievance registration, departmental routing, status progression, and transparent resolution tracking.

---

## 🏛️ Project Summary & Objectives

- **Course / Level:** Undergraduate Engineering / Bachelor of Computer Applications Capstone Project
- **Project Completion Status:** **80% Production-Ready Core Implementation** (Full functional MVP with database, backend logic, authentication, RBAC, administrative dispatch, and responsive UI).
- **Remaining 20%:** Advanced future extensions (SMS/Email gateway integration, GIS map plotting, automated PDF reporting, machine learning categorization) designed for post-submission development.

---

## 🛠️ Technology Stack

| Layer | Technologies & Tools |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Custom Responsive Municipal Theme), JavaScript (ES6+), Chart.js 4.4 |
| **Backend** | Python 3.13, Flask 3.1, Jinja2 Templating, Werkzeug Security |
| **Database** | SQLite3, Raw SQL Schema with Foreign Keys, Triggers, and Indexes |
| **Architecture** | Flask Application Factory Pattern, Blueprints, Service Layer, Repository Pattern |
| **Environment** | Visual Studio Code, PowerShell, Windows 10/11 |
| **Testing** | Pytest 9.1 |

---

## 📂 Project Directory Structure

```text
Municipal Portal Project/
├── app.py                      # Application factory, Jinja filters, context processors & error handlers
├── config.py                   # Configuration classes (Development, Testing, Production)
├── requirements.txt            # Python package dependencies
├── .env.example                # Sample environment variables
├── .gitignore                  # Git exclusion rules
├── README.md                   # Complete documentation, setup guide & viva notes
│
├── database/
│   ├── db.py                   # SQLite connection management & context teardown
│   ├── init_db.py              # Database seeding script with realistic municipal data
│   └── schema.sql              # Relational SQL schema with foreign keys & indexes
│
├── routes/
│   ├── admin.py                # Admin dashboard, filtering, assignment & status updates
│   ├── auth.py                 # Citizen & Admin registration, login, logout, profile
│   ├── citizen.py              # Citizen dashboard & notifications feed
│   ├── complaints.py           # Complaint filing, tracking, audit timeline & image serving
│   ├── departments.py          # Department & staff directory administration
│   └── utils.py                # RBAC decorators (@citizen_required, @admin_required), CSRF, file upload
│
├── services/
│   ├── auth_service.py         # Password hashing, validation & authentication logic
│   ├── complaint_service.py    # Complaint lifecycle, SQL queries, analytics & audit trail
│   ├── department_service.py   # Department and staff directory management
│   └── notification_service.py # In-app alert generation & read state tracking
│
├── static/
│   ├── css/
│   │   └── style.css           # Blue-and-white responsive corporate municipal stylesheet
│   └── js/
│       ├── app.js              # Navbar toggle, modal helpers, dynamic selects
│       └── validation.js       # Client-side form & file upload validation
│
├── templates/
│   ├── base.html               # Master layout with navbar, alerts, footer, and Chart.js
│   ├── index.html              # Public landing page with live municipal counters
│   ├── about.html              # Municipal authority mission & vision
│   ├── services.html           # Public catalog of municipal services
│   ├── how_it_works.html       # 4-stage resolution lifecycle guide
│   ├── contact.html            # Municipal helpline & emergency contact directory
│   ├── login.html              # Citizen sign-in portal
│   ├── register.html           # Citizen registration form
│   ├── admin_login.html        # Administrative staff sign-in portal
│   ├── profile.html            # User account management
│   ├── citizen_dashboard.html  # Citizen overview with KPI cards & recent requests
│   ├── my_complaints.html      # Citizen complaint list with search, filter & pagination
│   ├── submit_complaint.html   # Grievance submission form with image upload
│   ├── complaint_success.html  # Post-submission confirmation with tracking reference
│   ├── complaint_details.html  # Full details, visual stepper, photo preview & audit log
│   ├── notifications.html      # Citizen notification center
│   ├── admin_dashboard.html    # Command center with KPI cards & Chart.js visualizations
│   ├── admin_complaints.html   # Admin complaint registry with multi-criteria filtering
│   ├── manage_departments.html # Department & staff management directory
│   ├── 400.html                # Bad request error page
│   ├── 403.html                # Access forbidden error page
│   ├── 404.html                # Page not found error page
│   └── 500.html                # Internal server error page
│
├── tests/
│   └── test_portal.py          # Pytest suite testing all core workflows
│
├── instance/
│   └── smart_city.db           # SQLite database file (created automatically)
└── uploads/                    # Secure image attachment storage directory
```

---

## 📊 Project Completion Checklist

### ✅ Implemented Core Features (80% Scope)
1. **Citizen Authentication & Security:**
   - Registration with input validation (name, email, phone, address).
   - Password hashing via PBKDF2/SHA-256 (`werkzeug.security`).
   - Role-based access control (`@login_required`, `@citizen_required`, `@admin_required`).
   - Session management and CSRF token protection.
2. **Citizen Portal & Workflows:**
   - Real-time statistics: Total submitted, Under Review, In Progress, Resolved.
   - Grievance submission with title, category, priority, street address, landmark, and photo evidence.
   - Unique tracking reference generation (format: `SCC-YYYYMMDD-XXXX`).
   - Citizen complaints history with search, status filters, category filters, and pagination.
   - Comprehensive tracking view with visual 4-stage workflow stepper (`Submitted` → `Assigned` → `In Progress` → `Resolved`).
   - Chronological audit history log detailing who updated the status, when, and remarks.
   - In-app notification bell with unread badge count and "mark as read" capability.
3. **Municipal Administration & Operations:**
   - Separate Administrative login portal (`/admin/login`).
   - Command center dashboard featuring municipal KPI cards and real-time Chart.js graphs (Status Doughnut and Category Bar chart).
   - Comprehensive Complaint Registry with multi-column filtering (Keyword, Status, Priority, Category, Department, Date Range).
   - Department assignment and field officer routing.
   - Status updates with official administrative remarks and citizen notification generation.
   - Priority reassignment and category reclassification.
   - Department and staff directory management (add department, toggle active status, add staff).
4. **Database & Data Integrity:**
   - Relational SQLite schema with 6 tables (`users`, `departments`, `staff`, `complaints`, `complaint_history`, `notifications`).
   - Foreign key constraints enabled (`PRAGMA foreign_keys = ON`).
   - Optimized indexes on emails, statuses, priorities, and dates.
   - Automatic seeding with demo citizens, departments, officers, and complaints.
5. **UI/UX Design:**
   - Clean, professional blue-and-white civic theme.
   - Fully responsive design on desktop, tablet, and mobile browsers.

---

### ⏳ Remaining Advanced Extensions (20% Future Scope)
*Designed for post-submission enhancement or master's thesis extension:*
1. **External Gateway Integrations:** Twilio / Fast2SMS SMS notifications and SendGrid email notifications.
2. **Interactive GIS Mapping:** OpenStreetMap / Leaflet.js pin drops with heatmaps of high-grievance wards.
3. **Automated Export & Reports:** Generating downloadable PDF grievance summaries or Excel export sheets.
4. **AI/ML Automated Triage:** Natural Language Processing (NLP) to predict complaint category and priority from text.
5. **Citizen Feedback & Rating:** Post-resolution 5-star rating and satisfaction survey.

---

## 🚀 Setup & Execution Guide (VS Code on Windows)

Open **VS Code**, open the project folder `Municipal Portal Project`, and launch a new **PowerShell** terminal (`Ctrl + ~`).

### Step 1: Verify Python Installation
Verify Python 3.13 is available:
```powershell
py -3.13 --version
```

### Step 2: Create and Activate Virtual Environment (Recommended)
```powershell
py -3.13 -m venv venv
.\venv\Scripts\Activate.ps1
```
*(If PowerShell displays a script execution policy error, run `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass` and re-run the activate command).*

### Step 3: Install Required Dependencies
```powershell
pip install -r requirements.txt
```

### Step 4: Initialize and Seed the Database
```powershell
python database/init_db.py
```
*(Or use `py -3.13 database/init_db.py`)*

### Step 5: Run the Automated Test Suite
Verify that all 8 test suites pass:
```powershell
pytest -v
```

### Step 6: Start the Development Server
```powershell
python app.py
```
*(Or `py -3.13 app.py`)*

Open your browser and navigate to:
```text
http://127.0.0.1:5000
```

---

## 🔑 Demonstration Accounts

| Role | Email Address | Password | Purpose |
| :--- | :--- | :--- | :--- |
| **Municipal Administrator** | `admin@smartcity.gov` | `Admin@123` | Full administrative control, KPI dashboard, assignment & status updates |
| **Primary Citizen** | `citizen@smartcity.gov` | `Citizen@123` | Pre-loaded with complaints across all 4 workflow states |
| **Secondary Citizen** | `sarah@smartcity.gov` | `Citizen@123` | Demonstrates data isolation and role-based privacy |

---

## 🔄 The 4-Stage Resolution Workflow

```text
[Citizen Submits] 
       ↓ (Status: 'Submitted', Ticket: SCC-YYYYMMDD-XXXX)
[Admin Reviews]
       ↓ (Routes to Department / Field Officer)
[Status: 'Assigned']
       ↓ (Field crew begins repairs)
[Status: 'In Progress']
       ↓ (Maintenance verified & closed)
[Status: 'Resolved']
```

Every state change creates an immutable audit record in the `complaint_history` table and pushes a notification to the citizen.

---

## 🎓 College Viva & Demonstration Guide

When presenting this project to examiners, highlight the following design choices:

1. **Why Flask over Django?**
   Flask is lightweight, unopinionated, and transparent. It allows clean demonstration of custom SQL queries, application factory patterns, and manual session management without framework magic.
2. **How is security handled?**
   - **SQL Injection:** Parameterized queries (`?` placeholders) used in 100% of queries.
   - **Authentication:** Werkzeug `generate_password_hash` using salted PBKDF2/SHA-256.
   - **Authorization (RBAC):** Custom Python decorators (`@citizen_required`, `@admin_required`) enforce server-side validation.
   - **Cross-Site Request Forgery (CSRF):** Unique session tokens validated on mutating HTTP methods (`POST`, `PUT`, `DELETE`).
   - **File Upload Security:** File extension whitelisting (`jpg`, `jpeg`, `png`), UUID-based filename scrambling, and file size limits.
3. **Database Normalization:**
   The relational model is normalized to 3NF. Citizens and Admins share the unified `users` table with a `role` discriminator. Status changes are stored in an audit table (`complaint_history`), ensuring an immutable tracking log.
