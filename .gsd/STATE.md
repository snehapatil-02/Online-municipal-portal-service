# Shirpur-Varwade Municipal Council — Portal State & Pending Real-World Data

**Generated Date:** 2026-11-04  
**Project:** Online Municipal Service Request & Grievance Redressal Portal  
**Jurisdiction:** Shirpur-Varwade Municipal Council (शिरपूर-वरवाडे नगरपरिषद), Dhule District, Maharashtra  

---

## 1. Confirmed Real-World Civic Entities

| Entity / Field | Value | Notes |
| :--- | :--- | :--- |
| **Council Name (Marathi)** | शिरपूर-वरवाडे नगरपरिषद | Rendered across all templates and Devanagari UI elements |
| **Council Name (English)** | Shirpur-Varwade Municipal Council | Used in English contexts, title tags, and meta tags |
| **Taluka** | Shirpur (शिरपूर) | Sub-district administrative division |
| **District** | Dhule (धुळे) | District jurisdiction in Khandesh region, Maharashtra |
| **State** | Maharashtra (महाराष्ट्र) | Government of Maharashtra Urban Development Department |
| **Default Pincode** | 425405 | Shirpur Head Post Office postal code |
| **Complaint Number Prefix** | `SVN-` | Format: `SVN-YYYYMMDD-XXXX` (replaced legacy `SCC-`) |
| **Database Instance** | `instance/shirpur_portal.db` | Renamed from legacy `smart_city.db` |

---

## 2. Pending Real-World Contact Data

As per council rebrand guidelines, unverified/placeholder contact channels use the standard fallback:  
`माहिती लवकरच उपलब्ध होईल / Information pending`  
These values can be configured dynamically via environment variables (`.env`) without altering code.

| Configuration Key | Environment Variable | Current Portal Display Value | Pending Verification Source |
| :--- | :--- | :--- | :--- |
| **Office Address** | `OFFICE_ADDRESS` | माहिती लवकरच उपलब्ध होईल / Information pending | Municipal Council Administrative Building, Subhash Road, Shirpur |
| **Pincode** | `PINCODE` | माहिती लवकरच उपलब्ध होईल / Information pending | Shirpur Head Post Office |
| **Office Hours** | `OFFICE_HOURS` | माहिती लवकरच उपलब्ध होईल / Information pending | Official administrative office timings |
| **Central Helpline** | `HELPLINE` | माहिती लवकरच उपलब्ध होईल / Information pending | Central Municipal Helpline Desk |
| **WhatsApp Support** | `WHATSAPP` | माहिती लवकरच उपलब्ध होईल / Information pending | Municipal Citizen WhatsApp Grievance Cell |
| **Helpdesk Email** | `HELPDESK_EMAIL` | माहिती लवकरच उपलब्ध होईल / Information pending | Official council grievance e-mail |
| **Official Website** | `OFFICIAL_WEBSITE` | माहिती लवकरच उपलब्ध होईल / Information pending | Council official government portal URL |
| **Admin Account** | `ADMIN_EMAIL` | Configured via `database/create_admin.py` | Municipal Chief Officer / Designated System Administrator |

---

## 3. Municipal Departments Directory

All 6 core municipal departments have been seeded in `departments` table with placeholder officers (`Officer in charge (name pending)`):

| # | Department Name | Scope / Functions | Department Line Status |
| :-: | :--- | :--- | :--- |
| **1** | **Roads and Public Works** | Pothole repairs, asphalt resurfacing, road dividers, speed breakers, and paver blocks across Shirpur-Varwade. | `DEPT_ROADS` (Pending) |
| **2** | **Water Supply** | Water distribution network, pipeline leak repairs, overhead tanks, and water pressure control. | `DEPT_WATER` (Pending) |
| **3** | **Sanitation and Garbage Collection** | Door-to-door waste collection, public dustbins, street sweeping, and solid waste management. | `DEPT_SANITATION` (Pending) |
| **4** | **Drainage and Sewerage** | Underground sewer maintenance, storm water drains, manholes, and drainage clearance. | `DEPT_DRAINAGE` (Pending) |
| **5** | **Electrical and Street Lighting** | LED streetlights, high-mast illumination, maintenance of fixtures, and municipal electrical systems. | `DEPT_ELECTRICAL` (Pending) |
| **6** | **Parks and Public Infrastructure** | Public gardens, children play equipment, civic monuments, and green spaces. | `DEPT_PARKS` (Pending) |

---

## 4. Architectural & Safety Enhancements Implemented

1. **Single Source of Truth (`site_info.py`):**
   - Central dictionary `SITE` injected into Jinja context across all templates via `@app.context_processor`.
   - Reads environment overrides with safe localized defaults.
2. **Database Cleanliness & Security:**
   - Fake demo citizens and demo complaints excluded from default `python database/init_db.py`.
   - Optional demo fixtures segregated into `seed_demo_data(conn)` with `--demo` flag using reserved `.invalid` domains.
   - Interactive `database/create_admin.py` prompts securely for minimum 10-character admin password.
3. **Endpoint Hardening:**
   - Legacy `/download-zip` endpoint completely removed from `app.py`.
   - Debug mode in `app.py` bound to `FLASK_DEBUG` environment variable (`debug_mode = os.environ.get('FLASK_DEBUG', '0') == '1'`).
   - Production assertion in `config.py` enforces cryptographically secure non-default `SECRET_KEY`.
4. **Photographs & Brand Identity:**
   - Authentic Shirpur-Varwade council building photo deployed as `council-building.jpg` and `council-building-800.jpg` with `loading="lazy"`.
   - Devanagari typography (`Nirmala UI`, `Mukta`) integrated into CSS design system.
   - Open Graph tags added to `base.html` for social sharing.

