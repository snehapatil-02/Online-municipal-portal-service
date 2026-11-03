# Rebrand Audit Report (Shirpur-Varwade Municipal Council)

## 1. Pattern Sweep Results

### Pattern: solapur (0 occurrences)

_No occurrences found._

### Pattern: सोलापूर (0 occurrences)

_No occurrences found._

### Pattern: सोलापुर (0 occurrences)

_No occurrences found._

### Pattern: SMC (0 occurrences)

_No occurrences found._

### Pattern: solapurcorporation (0 occurrences)

_No occurrences found._

### Pattern: 0217 (0 occurrences)

_No occurrences found._

### Pattern: 4130 (0 occurrences)

_No occurrences found._

### Pattern: smart city (26 occurrences)

| File | Line | Snippet |
|---|---|---|
| .env | 1 | # Smart City Connect Environment Variables |
| .env.example | 1 | # Smart City Connect Environment Variables |
| app.py | 13 | """Application factory for Smart City Connect.""" |
| README.md | 1 | # Smart City Connect |
| database/schema.sql | 1 | -- Smart City Connect: Digital Municipal Service Request and Complaint Management Portal |
| services/complaint_service.py | 90 | VALUES (?, ?, NULL, 'Submitted', 'Complaint submitted via Smart City Connect portal.') |
| static/css/style.css | 2 | SMART CITY CONNECT: Digital Municipal Portal |
| static/js/app.js | 2 | * Smart City Connect: Frontend Application Script |
| static/js/translations.js | 2 | * Smart City Connect: Multilingual Engine (English, मराठी, हिंदी) |
| static/js/translations.js | 192 | "footer_about_title": "Smart City Connect", |
| static/js/validation.js | 2 | * Smart City Connect: Client-Side Form Validation |
| templates/400.html | 3 | {% block title %}400 Bad Request - Smart City Connect{% endblock %} |
| templates/403.html | 3 | {% block title %}403 Forbidden - Smart City Connect{% endblock %} |
| templates/404.html | 3 | {% block title %}404 Not Found - Smart City Connect{% endblock %} |
| templates/500.html | 3 | {% block title %}500 Internal Server Error - Smart City Connect{% endblock %} |
| templates/admin_dashboard.html | 3 | {% block title %}Admin Dashboard - Smart City Connect{% endblock %} |
| templates/citizen_dashboard.html | 3 | {% block title %}Citizen Dashboard - Smart City Connect{% endblock %} |
| templates/complaint_details.html | 3 | {% block title %}Complaint {{ complaint.complaint_number }} - Smart City Connect{% endblock %} |
| templates/complaint_success.html | 3 | {% block title %}Submission Successful - Smart City Connect{% endblock %} |
| templates/how_it_works.html | 3 | {% block title %}How It Works - Smart City Connect{% endblock %} |
| templates/how_it_works.html | 9 | <h1 style="margin-top: 0.5rem; font-size: 2.25rem;">How Smart City Connect Works</h1> |
| templates/index.html | 3 | {% block title %}Smart City Connect - Digital Municipal Service Request Portal{% endblock %} |
| templates/login.html | 3 | {% block title %}Citizen Sign In - Smart City Connect{% endblock %} |
| templates/my_complaints.html | 3 | {% block title %}My Complaints - Smart City Connect{% endblock %} |
| templates/notifications.html | 3 | {% block title %}Notifications Center - Smart City Connect{% endblock %} |
| templates/services.html | 3 | {% block title %}Municipal Services Catalog - Smart City Connect{% endblock %} |

### Pattern: smartcity (21 occurrences)

| File | Line | Snippet |
|---|---|---|
| README.md | 197 | \| **Municipal Administrator** \| `admin@smartcity.gov` \| `Admin@123` \| Full administrative control, KPI dashboard, assignment & |
| README.md | 198 | \| **Primary Citizen** \| `citizen@smartcity.gov` \| `Citizen@123` \| Pre-loaded with complaints across all 4 workflow states \| |
| README.md | 199 | \| **Secondary Citizen** \| `sarah@smartcity.gov` \| `Citizen@123` \| Demonstrates data isolation and role-based privacy \| |
| database/init_db.py | 74 | legacy_admin_email = "admin@smartcity.gov" |
| database/init_db.py | 100 | demo_citizen_email = "citizen@smartcity.gov" |
| database/init_db.py | 271 | print("Legacy Admin:     admin@smartcity.gov   / Admin@123") |
| database/init_db.py | 274 | print("Demo Citizen:     citizen@smartcity.gov / Citizen@123") |
| static/js/translations.js | 411 | "footer_email": "✉️ ई-मेल: support@smartcity.gov", |
| static/js/translations.js | 615 | "footer_email": "✉️ ईमेल: support@smartcity.gov", |
| templates/login.html | 22 | <input type="email" id="email" name="email" class="form-control" placeholder="e.g. citizen@smartcity.gov" value="{{ email or '' }} |
| templates/manage_departments.html | 70 | <input type="email" id="staff_email" name="email" class="form-control" placeholder="ramesh@smartcity.gov" required> |
| tests/test_portal.py | 58 | client.post('/login', data={'email': 'citizen@smartcity.gov', 'password': 'Citizen@123'}, follow_redirects=True) |
| tests/test_portal.py | 83 | # Seed complaint 1 belongs to citizen@smartcity.gov |
| tests/test_portal.py | 84 | # Login as sarah@smartcity.gov (secondary citizen) |
| tests/test_portal.py | 85 | client.post('/login', data={'email': 'sarah@smartcity.gov', 'password': 'Citizen@123'}, follow_redirects=True) |
| tests/test_portal.py | 93 | client.post('/admin/login', data={'email': 'admin@smartcity.gov', 'password': 'Admin@123'}, follow_redirects=True) |
| tests/test_portal.py | 107 | client.post('/login', data={'email': 'citizen@smartcity.gov', 'password': 'Citizen@123'}, follow_redirects=True) |
| tests/test_portal.py | 114 | resp = client.post('/admin/login', data={'email': 'admin@smartcity.gov', 'password': 'Admin@123'}, follow_redirects=True) |
| tests/test_portal.py | 143 | client.post('/admin/login', data={'email': 'admin@smartcity.gov', 'password': 'Admin@123'}, follow_redirects=True) |
| tests/test_portal.py | 156 | 'email': 'harish.forestry@smartcity.gov', |
| tests/test_portal.py | 165 | client.post('/login', data={'email': 'citizen@smartcity.gov', 'password': 'Citizen@123'}, follow_redirects=True) |

### Pattern: SMART-CITY (5 occurrences)

| File | Line | Snippet |
|---|---|---|
| static/js/translations.js | 312 | "hindi_f3_desc": "नगर निगम टोल-फ्री हेल्पलाइन 1800-SMART-CITY और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।", |
| static/js/translations.js | 458 | "ticker_text_3": "आपातकालीन नियंत्रण कक्ष: 02563-222100 \| टोल-फ्री नंबर: 1800-SMART-CITY", |
| static/js/translations.js | 516 | "hindi_f3_desc": "नगर निगम टोल-फ्री हेल्पलाइन 1800-SMART-CITY और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।", |
| static/js/translations.js | 614 | "footer_tollfree": "📞 नागरिक टोल-फ्री: 1800-SMART-CITY", |
| templates/index.html | 277 | <p data-i18n="hindi_f3_desc">नगर निगम टोल-फ्री हेल्पलाइन 1800-SMART-CITY और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।</p> |

### Pattern: SCC (20 occurrences)

| File | Line | Snippet |
|---|---|---|
| .env | 6 | SECRET_KEY=scc-dev-secret-key-change-in-production-2026-secure |
| .env.example | 6 | SECRET_KEY=scc-dev-secret-key-change-in-production-2026-secure |
| config.py | 9 | SECRET_KEY = os.environ.get('SECRET_KEY', 'scc-dev-secret-key-32-chars-safe-default-2026') |
| README.md | 112 | - Unique tracking reference generation (format: `SCC-YYYYMMDD-XXXX`). |
| README.md | 207 | ↓ (Status: 'Submitted', Ticket: SCC-YYYYMMDD-XXXX) |
| database/init_db.py | 119 | "num": "SCC-20261010-1001", |
| database/init_db.py | 140 | "num": "SCC-20261011-1002", |
| database/init_db.py | 160 | "num": "SCC-20261011-1003", |
| database/init_db.py | 179 | "num": "SCC-20261012-1004", |
| database/init_db.py | 201 | "num": "SCC-20261012-1005", |
| services/complaint_service.py | 51 | """Generate a unique complaint reference number like SCC-20261010-4A8F.""" |
| services/complaint_service.py | 56 | candidate = f"SCC-{today_str}-{suffix}" |
| services/complaint_service.py | 60 | return f"SCC-{today_str}-{random.randint(1000, 9999)}" |
| templates/index.html | 510 | Once you submit an issue, a unique reference ID (e.g. SCC-20261010-ABCD) is generated. You can check the complete status, assigned |
| tests/test_portal.py | 74 | assert b"SCC-" in resp.data |
| tests/test_portal.py | 87 | # Sarah attempts to access John's complaint (SCC-20261001-1001) |
| tests/test_portal.py | 88 | resp = client.get('/complaints/SCC-20261001-1001') |
| tests/test_portal.py | 95 | # Admin accesses John's complaint (SCC-20261001-1001) successfully |
| tests/test_portal.py | 96 | resp = client.get('/complaints/SCC-20261001-1001') |
| tests/test_portal.py | 98 | assert b"SCC-20261001-1001" in resp.data |

### Pattern: SCC- (20 occurrences)

| File | Line | Snippet |
|---|---|---|
| .env | 6 | SECRET_KEY=scc-dev-secret-key-change-in-production-2026-secure |
| .env.example | 6 | SECRET_KEY=scc-dev-secret-key-change-in-production-2026-secure |
| config.py | 9 | SECRET_KEY = os.environ.get('SECRET_KEY', 'scc-dev-secret-key-32-chars-safe-default-2026') |
| README.md | 112 | - Unique tracking reference generation (format: `SCC-YYYYMMDD-XXXX`). |
| README.md | 207 | ↓ (Status: 'Submitted', Ticket: SCC-YYYYMMDD-XXXX) |
| database/init_db.py | 119 | "num": "SCC-20261010-1001", |
| database/init_db.py | 140 | "num": "SCC-20261011-1002", |
| database/init_db.py | 160 | "num": "SCC-20261011-1003", |
| database/init_db.py | 179 | "num": "SCC-20261012-1004", |
| database/init_db.py | 201 | "num": "SCC-20261012-1005", |
| services/complaint_service.py | 51 | """Generate a unique complaint reference number like SCC-20261010-4A8F.""" |
| services/complaint_service.py | 56 | candidate = f"SCC-{today_str}-{suffix}" |
| services/complaint_service.py | 60 | return f"SCC-{today_str}-{random.randint(1000, 9999)}" |
| templates/index.html | 510 | Once you submit an issue, a unique reference ID (e.g. SCC-20261010-ABCD) is generated. You can check the complete status, assigned |
| tests/test_portal.py | 74 | assert b"SCC-" in resp.data |
| tests/test_portal.py | 87 | # Sarah attempts to access John's complaint (SCC-20261001-1001) |
| tests/test_portal.py | 88 | resp = client.get('/complaints/SCC-20261001-1001') |
| tests/test_portal.py | 95 | # Admin accesses John's complaint (SCC-20261001-1001) successfully |
| tests/test_portal.py | 96 | resp = client.get('/complaints/SCC-20261001-1001') |
| tests/test_portal.py | 98 | assert b"SCC-20261001-1001" in resp.data |

### Pattern: 080- (0 occurrences)

_No occurrences found._

### Pattern: 560001 (0 occurrences)

_No occurrences found._

### Pattern: 98765 (2 occurrences)

| File | Line | Snippet |
|---|---|---|
| database/init_db.py | 80 | """, ("Municipal Super Administrator", legacy_admin_email, "+91 98765 00001", legacy_admin_hash, "Shirpur Warwade Nagar Parishad C |
| templates/manage_departments.html | 75 | <input type="tel" id="staff_phone" name="phone" class="form-control" placeholder="+91 98765 43210"> |

### Pattern: Corporation (8 occurrences)

| File | Line | Snippet |
|---|---|---|
| README.md | 4 | An end-to-end civic grievance and municipal service request management system designed for municipal corporations and urban local  |
| static/js/translations.js | 17 | "nav_corp": "Corporation", |
| static/js/translations.js | 115 | "services_desc": "Comprehensive coverage of urban services managed by your local Municipal Corporation.", |
| static/js/translations.js | 156 | "submit_subheading": "Fill in the details below to report an issue to your municipal corporation", |
| static/js/translations.js | 194 | "footer_division": "🏛️ Municipal Corporation Civic Operations Division", |
| templates/base.html | 51 | <!-- Corporation Dropdown --> |
| templates/base.html | 54 | <span>🏛️</span> <span data-i18n="nav_corp">Corporation</span> <span class="caret">▾</span> |
| templates/index.html | 368 | Comprehensive coverage of urban services managed by your local Municipal Corporation. |

### Pattern: Sector 14 (2 occurrences)

| File | Line | Snippet |
|---|---|---|
| static/js/translations.js | 166 | "placeholder_location": "e.g. Sector 14, Crossroad 3", |
| tests/test_portal.py | 66 | 'location': 'Sector 14, 2nd Avenue Corner', |

### Pattern: Green Valley (0 occurrences)

_No occurrences found._

### Pattern: Lakeview (0 occurrences)

_No occurrences found._

## 2. Hard-Coded Information in Templates & Database

### Hard-Coded Email Addresses

| File | Line | Email | Context |
|---|---|---|---|
| database/init_db.py | 44 | pwd@shirpurmc.gov.in | ("Er. D. S. Patil (PWD City Engineer)", "pwd@shirpurmc.gov.in", "+91 94222 55013", dept_map["Roads and Public Works"]), |
| database/init_db.py | 45 | water@shirpurmc.gov.in | ("Er. R. M. Chaudhari (Water Works Superintendent)", "water@shirpurmc.gov.in", "+91 94222 55014", dept_map["Water Supply |
| database/init_db.py | 46 | sanitation@shirpurmc.gov.in | ("Shri. S. B. Marathe (Chief Sanitation Inspector)", "sanitation@shirpurmc.gov.in", "+91 94222 55015", dept_map["Sanitat |
| database/init_db.py | 47 | drainage@shirpurmc.gov.in | ("Er. K. V. Sonawane (Drainage Engineer)", "drainage@shirpurmc.gov.in", "+91 94222 55016", dept_map["Drainage and Sewera |
| database/init_db.py | 48 | electrical@shirpurmc.gov.in | ("Shri. N. P. Girase (Electrical Supervisor)", "electrical@shirpurmc.gov.in", "+91 94222 55017", dept_map["Electrical an |
| database/init_db.py | 49 | parks@shirpurmc.gov.in | ("Er. M. A. Wagh (Town Planning & Parks)", "parks@shirpurmc.gov.in", "+91 94222 55018", dept_map["Parks and Public Infra |
| database/init_db.py | 65 | admin@shirpurmc.gov.in | shirpur_admin_email = "admin@shirpurmc.gov.in" |
| database/init_db.py | 74 | admin@smartcity.gov | legacy_admin_email = "admin@smartcity.gov" |
| database/init_db.py | 83 | rahul.patil@shirpur.in | citizen1_email = "rahul.patil@shirpur.in" |
| database/init_db.py | 91 | priya.sharma@shirpur.in | citizen2_email = "priya.sharma@shirpur.in" |
| database/init_db.py | 100 | citizen@smartcity.gov | demo_citizen_email = "citizen@smartcity.gov" |
| database/init_db.py | 270 | admin@shirpurmc.gov.in | print("Official Admin:   admin@shirpurmc.gov.in / Admin@shirpur2026") |
| database/init_db.py | 271 | admin@smartcity.gov | print("Legacy Admin:     admin@smartcity.gov   / Admin@123") |
| database/init_db.py | 272 | rahul.patil@shirpur.in | print("Citizen 1 (Patil): rahul.patil@shirpur.in / Citizen@123") |
| database/init_db.py | 273 | priya.sharma@shirpur.in | print("Citizen 2 (Sharma): priya.sharma@shirpur.in / Citizen@123") |
| database/init_db.py | 274 | citizen@smartcity.gov | print("Demo Citizen:     citizen@smartcity.gov / Citizen@123") |
| templates/admin_login.html | 23 | admin@shirpurmc.gov.in | <input type="email" id="email" name="email" class="form-control" placeholder="admin@shirpurmc.gov.in" value="{{ email or |
| templates/base.html | 13 | chart.js@4.4.1 | <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script> |
| templates/base.html | 222 | contact@shirpurmc.gov.in | ✉️ ईमेल: <strong>contact@shirpurmc.gov.in</strong> |
| templates/contact.html | 91 | contact@shirpurmc.gov.in | <strong>अधिकृत ईमेल:</strong> <a href="mailto:contact@shirpurmc.gov.in">contact@shirpurmc.gov.in</a> / <a href="mailto:c |
| templates/contact.html | 91 | copshirpur@gmail.com | <strong>अधिकृत ईमेल:</strong> <a href="mailto:contact@shirpurmc.gov.in">contact@shirpurmc.gov.in</a> / <a href="mailto:c |
| templates/login.html | 22 | citizen@smartcity.gov | <input type="email" id="email" name="email" class="form-control" placeholder="e.g. citizen@smartcity.gov" value="{{ emai |
| templates/manage_departments.html | 70 | ramesh@smartcity.gov | <input type="email" id="staff_email" name="email" class="form-control" placeholder="ramesh@smartcity.gov" required> |
| templates/register.html | 42 | rahul@example.com | <input type="email" id="email" name="email" class="form-control" placeholder="rahul@example.com" value="{{ email or '' } |

### Hard-Coded Phone Numbers

_None found._

### Hard-Coded Person Names

| File | Line | Person Name | Context |
|---|---|---|---|
| database/init_db.py | 44 | Er. D. S. Patil | ("Er. D. S. Patil (PWD City Engineer)", "pwd@shirpurmc.gov.in", "+91 94222 55013", dept_map["Roads and Public Works"]), |
| database/init_db.py | 45 | Er. R. M. Chaudhari | ("Er. R. M. Chaudhari (Water Works Superintendent)", "water@shirpurmc.gov.in", "+91 94222 55014", dept_map["Water Supply |
| database/init_db.py | 46 | Shri. S. B. Marathe | ("Shri. S. B. Marathe (Chief Sanitation Inspector)", "sanitation@shirpurmc.gov.in", "+91 94222 55015", dept_map["Sanitat |
| database/init_db.py | 47 | Er. K. V. Sonawane | ("Er. K. V. Sonawane (Drainage Engineer)", "drainage@shirpurmc.gov.in", "+91 94222 55016", dept_map["Drainage and Sewera |
| database/init_db.py | 48 | Shri. N. P. Girase | ("Shri. N. P. Girase (Electrical Supervisor)", "electrical@shirpurmc.gov.in", "+91 94222 55017", dept_map["Electrical an |
| database/init_db.py | 49 | Er. M. A. Wagh | ("Er. M. A. Wagh (Town Planning & Parks)", "parks@shirpurmc.gov.in", "+91 94222 55018", dept_map["Parks and Public Infra |
| database/init_db.py | 89 | Rahul Patil | """, ("राहुल दीपक पाटील (Rahul Patil)", citizen1_email, "+91 98230 12345", citizen1_hash, "फ्लॅट २०४, श्रीराम हाइट्स, कर |
| database/init_db.py | 89 | राहुल दीपक पाटील | """, ("राहुल दीपक पाटील (Rahul Patil)", citizen1_email, "+91 98230 12345", citizen1_hash, "फ्लॅट २०४, श्रीराम हाइट्स, कर |
| database/init_db.py | 97 | Priya Sharma | """, ("प्रिया शर्मा (Priya Sharma)", citizen2_email, "+91 98230 12346", citizen2_hash, "प्लॉट १२, आनंद नगर, निमझरी नाक्य |
| database/init_db.py | 97 | प्रिया शर्मा | """, ("प्रिया शर्मा (Priya Sharma)", citizen2_email, "+91 98230 12346", citizen2_hash, "प्लॉट १२, आनंद नगर, निमझरी नाक्य |
| templates/register.html | 32 | राहुल दीपक पाटील | <input type="text" id="full_name" name="full_name" class="form-control" placeholder="उदा. राहुल दीपक पाटील / Rahul D. Pa |

### Hard-Coded Addresses and Locations

| File | Line | Context |
|---|---|---|
| database/init_db.py | 23 | ("Roads and Public Works", "Pothole repairs, asphalt resurfacing, road dividers, speed breakers, and paver blocks across Shirpur wards."), |
| database/init_db.py | 69 | VALUES (?, ?, ?, ?, 'admin', 'Ward 24 - Gandhi Statue & Nagar Parishad Office Parisar', ?, '425405') |
| database/init_db.py | 78 | VALUES (?, ?, ?, ?, 'admin', 'Ward 24 - Gandhi Statue & Nagar Parishad Office Parisar', ?, '425405') |
| database/init_db.py | 87 | VALUES (?, ?, ?, ?, 'citizen', 'Ward 2 - Karvand Naka & R.C. Patel Campus Area', ?, '425405') |
| database/init_db.py | 95 | VALUES (?, ?, ?, ?, 'citizen', 'Ward 1 - Nimzari Naka & Anand Nagar', ?, '425405') |
| database/init_db.py | 103 | VALUES (?, ?, ?, ?, 'citizen', 'Ward 3 - Subhash Chowk & Central Bazar', ?, '425405') |
| database/init_db.py | 124 | "ward": "Ward 2 - Karvand Naka & R.C. Patel Campus Area", |
| database/init_db.py | 145 | "ward": "Ward 1 - Nimzari Naka & Anand Nagar", |
| database/init_db.py | 147 | "landmark": "Near Nimzari Naka Chowk", |
| database/init_db.py | 165 | "ward": "Ward 3 - Subhash Chowk & Central Bazar", |
| database/init_db.py | 167 | "landmark": "Near Subhash Chowk Circle", |
| database/init_db.py | 184 | "ward": "Ward 2 - Karvand Naka & R.C. Patel Campus Area", |
| database/init_db.py | 186 | "landmark": "Near Karvand Naka Chowk", |
| database/init_db.py | 206 | "ward": "Ward 7 - Warwade Gaothan (Old Town)", |
| templates/how_it_works.html | 33 | Fill out the brief complaint form. Select the category (e.g. Potholes, Water leak, Streetlight), describe the issue, specify the street loca |
| templates/profile.html | 12 | <h2>User Profile & Shirpur Ward Information</h2> |
| templates/profile.html | 45 | <label class="form-label" for="ward">Shirpur Ward / Prabhag (प्रभाग)</label> |
| templates/profile.html | 47 | <option value="">-- Select Your Ward / Locality --</option> |
| templates/profile.html | 57 | <input type="text" id="address" name="address" class="form-control" value="{{ user.address or '' }}" placeholder="House No., Street, Colony  |
| templates/register.html | 59 | <!-- Ward / Prabhag Selection --> |
| templates/register.html | 62 | शिरपूर प्रभाग / वॉर्ड निवडा (Ward / Locality) <span class="required">*</span> |
| templates/register.html | 65 | <option value="">-- प्रभाग / परिसर निवडा (Select Your Shirpur Ward) --</option> |
| templates/register.html | 77 | शिरपूर स्थानिक पत्ता (Street Address / Landmark) <span class="required">*</span> |
| templates/register.html | 80 | <div class="form-help">House/Flat No., Road name, Colony in Shirpur</div> |
| templates/submit_complaint.html | 51 | <!-- Shirpur Ward Selection --> |
| templates/submit_complaint.html | 53 | <label class="form-label" for="ward">शिरपूर प्रभाग / वॉर्ड (Ward / Locality) <span class="required">*</span></label> |
| templates/submit_complaint.html | 55 | <option value="">-- प्रभाग निवडा (Select Shirpur Ward) --</option> |
| templates/submit_complaint.html | 66 | <label class="form-label" for="location"><span data-i18n="label_location">अचूक रस्ता किंवा गल्ली / Exact Street Address</span> <span class=" |
| templates/submit_complaint.html | 68 | <div class="form-help" data-i18n="help_location">Street name, crossroad, or area name in Shirpur</div> |

