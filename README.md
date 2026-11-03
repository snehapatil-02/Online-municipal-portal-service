# शिरपूर-वरवाडे नगरपरिषद नागरिक सेवा व तक्रार निवारण पोर्टल
## Shirpur-Varwade Municipal Council — Citizen Service & Grievance Redressal Portal
**Shirpur, District Dhule, Maharashtra**

A modern digital civic grievance redressal and municipal service management system for Shirpur-Varwade Municipal Council. The platform connects citizens directly with municipal departments, automating grievance registration, departmental routing, status progression, and transparent resolution tracking.

---

## 🏛️ System Overview

- **Municipal Body:** शिरपूर-वरवाडे नगरपरिषद (Shirpur-Varwade Municipal Council)
- **Jurisdiction:** Shirpur Taluka, Dhule District, Maharashtra
- **Core Functionality:** Online citizen grievance registration, departmental routing, 4-stage transparent lifecycle tracking, real-time administrative command center, and multilingual interface (Marathi, Hindi, English).

---

## 🛠️ Technology Stack

| Layer | Technologies & Tools |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 (Custom Responsive Municipal Theme), JavaScript (ES6+), Chart.js 4.4 |
| **Backend** | Python 3, Flask 3.1, Jinja2 Templating, Werkzeug Security |
| **Database** | SQLite3, Raw SQL Schema with Foreign Keys, Triggers, and Indexes |
| **Architecture** | Flask Application Factory Pattern, Blueprints, Service Layer, Repository Pattern |
| **Testing** | Pytest |

---

## 📂 Project Directory Structure

```text
Shirpur-Varwade Municipal Portal/
├── app.py                      # Application factory, Jinja filters, context processors & error handlers
├── site_info.py                # Single source of truth for council info and environment variables
├── config.py                   # Configuration classes (Development, Testing, Production)
├── requirements.txt            # Python package dependencies
├── .env.example                # Sample environment variables
├── .gitignore                  # Git exclusion rules
├── README.md                   # Complete documentation and setup guide
│
├── database/
│   ├── db.py                   # SQLite connection management & context teardown
│   ├── init_db.py              # Database seeding script with municipal departments
│   ├── create_admin.py         # Secure interactive admin account creation script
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
│   │   └── style.css           # Responsive civic municipal stylesheet with Devanagari typography
│   ├── images/                 # Municipal building and town photographs
│   └── js/
│       ├── app.js              # Navbar toggle, modal helpers, dynamic selects
│       ├── translations.js     # Multilingual engine (Marathi, Hindi, English)
│       └── validation.js       # Client-side form & file upload validation
│
├── templates/
│   ├── base.html               # Master layout with municipal navbar, alerts, footer, and OG tags
│   ├── index.html              # Public landing page with live municipal counters & multilingual cards
│   ├── about.html              # Municipal Council history, mission & council building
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
│   └── shirpur_portal.db       # SQLite database file (created automatically)
└── uploads/                    # Secure image attachment storage directory
```

---

## 🚀 Setup & Execution Guide

### Step 1: Clone and Enter the Project Directory
```powershell
cd "path/to/Online-municipal-portal-service-main"
```

### Step 2: Create and Activate Virtual Environment
```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### Step 3: Install Required Dependencies
```powershell
pip install -r requirements.txt
```

### Step 4: Environment Configuration
Copy the example environment file:
```powershell
cp .env.example .env
```
Ensure `ADMIN_EMAIL`, `DATABASE_PATH=instance/shirpur_portal.db`, and `SECRET_KEY` are configured in `.env`.

### Step 5: Initialize the Database
Initialize schema and municipal departments:
```powershell
python database/init_db.py
```
*(To include optional test/demo records during local development, use `python database/init_db.py --demo`).*

### Step 6: Create Administrator Account
Run the interactive administrative account creation utility:
```powershell
python database/create_admin.py
```
This utility reads `ADMIN_EMAIL` from `.env` and prompts securely for a strong password (minimum 10 characters).

### Step 7: Run the Automated Test Suite
```powershell
python -m pytest tests/ -v
```

### Step 8: Start the Application
```powershell
python app.py
```

Open your browser and navigate to:
```text
http://127.0.0.1:5000
```

---

## 🔄 The 4-Stage Resolution Workflow

```text
[Citizen Submits] 
       ↓ (Status: 'Submitted', Ticket: SVN-YYYYMMDD-XXXX)
[Admin Reviews]
       ↓ (Routes to Department / Officer in charge)
[Status: 'Assigned']
       ↓ (Field crew begins maintenance)
[Status: 'In Progress']
       ↓ (Repairs verified & closed)
[Status: 'Resolved']
```

Every state change creates an immutable audit record in the `complaint_history` table and dispatches an in-app notification to the citizen.
