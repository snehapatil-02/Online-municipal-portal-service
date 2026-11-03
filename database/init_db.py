import os
import sys
from pathlib import Path
from werkzeug.security import generate_password_hash

# Ensure project root is in sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from database.db import init_db, get_db
from config import Config

def seed_database(db_path=None):
    """Seed the database with Shirpur Warwade Municipal Council departments, staff, admin, and authentic sample complaints."""
    conn = init_db(db_path)
    cur = conn.cursor()

    print("Checking database schema and seeding Shirpur Warwade Municipal Council data...")

    # 1. Seed Municipal Departments
    departments = [
        ("Roads and Public Works", "Pothole repairs, asphalt resurfacing, road dividers, speed breakers, and paver blocks across Shirpur wards."),
        ("Water Supply", "Tapi & Arunavati river water distribution, pipeline leak repairs, overhead tanks, and water pressure control (शिरपूर पॅटर्न)."),
        ("Sanitation and Garbage Collection", "Door-to-door ghanta-gadi waste collection, public dustbins, street sweeping, and solid waste composting."),
        ("Drainage and Sewerage", "Underground sewer jetting, storm water drains, manholes, and flood mitigation."),
        ("Electrical and Street Lighting", "LED streetlights, high-mast lights at circles (Karvand/Nimzari Naka), transformers, and municipal cables."),
        ("Parks and Public Infrastructure", "Public gardens (Balaji Udyan, Priyadarshini Park), children play equipment, civic monuments, and green spaces.")
    ]

    for name, desc in departments:
        cur.execute("""
            INSERT INTO departments (name, description, active)
            VALUES (?, ?, 1)
            ON CONFLICT(name) DO UPDATE SET description=excluded.description;
        """, (name, desc))

    # Fetch department IDs
    cur.execute("SELECT id, name FROM departments")
    dept_map = {row['name']: row['id'] for row in cur.fetchall()}

    # 2. Seed Shirpur Municipal Staff
    sample_staff = [
        ("Er. D. S. Patil (PWD City Engineer)", "pwd@shirpurmc.gov.in", "+91 94222 55013", dept_map["Roads and Public Works"]),
        ("Er. R. M. Chaudhari (Water Works Superintendent)", "water@shirpurmc.gov.in", "+91 94222 55014", dept_map["Water Supply"]),
        ("Shri. S. B. Marathe (Chief Sanitation Inspector)", "sanitation@shirpurmc.gov.in", "+91 94222 55015", dept_map["Sanitation and Garbage Collection"]),
        ("Er. K. V. Sonawane (Drainage Engineer)", "drainage@shirpurmc.gov.in", "+91 94222 55016", dept_map["Drainage and Sewerage"]),
        ("Shri. N. P. Girase (Electrical Supervisor)", "electrical@shirpurmc.gov.in", "+91 94222 55017", dept_map["Electrical and Street Lighting"]),
        ("Er. M. A. Wagh (Town Planning & Parks)", "parks@shirpurmc.gov.in", "+91 94222 55018", dept_map["Parks and Public Infrastructure"])
    ]

    for full_name, email, phone, dept_id in sample_staff:
        cur.execute("""
            INSERT INTO staff (full_name, email, phone, department_id, active)
            VALUES (?, ?, ?, ?, 1)
            ON CONFLICT(email) DO UPDATE SET full_name=excluded.full_name, phone=excluded.phone;
        """, (full_name, email, phone, dept_id))

    cur.execute("SELECT id, full_name, department_id FROM staff")
    staff_records = cur.fetchall()
    staff_by_dept = {row['department_id']: row['id'] for row in staff_records}

    # 3. Seed Users (Official Shirpur Admin & Real Citizens)
    # Primary Official Admin
    shirpur_admin_email = "admin@shirpurmc.gov.in"
    shirpur_admin_hash = generate_password_hash("Admin@shirpur2026")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'admin', 'Ward 24 - Gandhi Statue & Nagar Parishad Office Parisar', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("मुख्याधिकारी / Municipal Council Administrator", shirpur_admin_email, "+91 94222 55013", shirpur_admin_hash, "शिरपूर वरवाडे नगरपरिषद प्रशासकीय भवन, सुभाष रोड, शिरपूर"))

    # Legacy Demo Admin Alias (Ensures older passwords continue to function)
    legacy_admin_email = "admin@smartcity.gov"
    legacy_admin_hash = generate_password_hash("Admin@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'admin', 'Ward 24 - Gandhi Statue & Nagar Parishad Office Parisar', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("Municipal Super Administrator", legacy_admin_email, "+91 98765 00001", legacy_admin_hash, "Shirpur Warwade Nagar Parishad Central Office"))

    # Shirpur Citizens
    citizen1_email = "rahul.patil@shirpur.in"
    citizen1_hash = generate_password_hash("Citizen@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'citizen', 'Ward 2 - Karvand Naka & R.C. Patel Campus Area', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("राहुल दीपक पाटील (Rahul Patil)", citizen1_email, "+91 98230 12345", citizen1_hash, "फ्लॅट २०४, श्रीराम हाइट्स, करवंद नाका, शिरपूर"))

    citizen2_email = "priya.sharma@shirpur.in"
    citizen2_hash = generate_password_hash("Citizen@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'citizen', 'Ward 1 - Nimzari Naka & Anand Nagar', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("प्रिया शर्मा (Priya Sharma)", citizen2_email, "+91 98230 12346", citizen2_hash, "प्लॉट १२, आनंद नगर, निमझरी नाक्याजवळ, शिरपूर"))

    # Legacy demo citizen alias
    demo_citizen_email = "citizen@smartcity.gov"
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'citizen', 'Ward 3 - Subhash Chowk & Central Bazar', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("नागरिक (Demo Citizen)", demo_citizen_email, "+91 98230 00002", citizen1_hash, "सुभाष चौक, मेन रोड, शिरपूर"))

    cur.execute("SELECT id FROM users WHERE email = ?", (shirpur_admin_email,))
    admin_id = cur.fetchone()['id']

    cur.execute("SELECT id FROM users WHERE email = ?", (citizen1_email,))
    c1_id = cur.fetchone()['id']

    cur.execute("SELECT id FROM users WHERE email = ?", (citizen2_email,))
    c2_id = cur.fetchone()['id']

    # 4. Seed Authentic Shirpur Grievances
    complaints_data = [
        {
            "num": "SCC-20261010-1001",
            "citizen": c1_id,
            "title": "Severe Potholes on Karvand Road near R. C. Patel Campus Gate",
            "desc": "A continuous stretch of damaged asphalt and multiple deep potholes roughly 5 inches deep have appeared near the college main gate. Two students skidded on two-wheelers yesterday.",
            "cat": "Road damage and potholes",
            "ward": "Ward 2 - Karvand Naka & R.C. Patel Campus Area",
            "loc": "Karvand Naka Chowk, near R. C. Patel Campus Road",
            "landmark": "Near R.C. Patel Educational Complex",
            "priority": "High",
            "status": "In Progress",
            "dept": dept_map["Roads and Public Works"],
            "staff": staff_by_dept[dept_map["Roads and Public Works"]],
            "resolved_at": None,
            "history": [
                (c1_id, None, "Submitted", "Complaint registered via Shirpur Municipal Portal."),
                (admin_id, "Submitted", "Assigned", "Assigned to PWD City Engineer. Road inspection team dispatched."),
                (admin_id, "Assigned", "In Progress", "Paver block and cold-mix asphalt patching underway.")
            ],
            "notif": "Work is in progress for your complaint regarding Karvand Road pothole repair."
        },
        {
            "num": "SCC-20261011-1002",
            "citizen": c2_id,
            "title": "Drinking Water Feeder Pipeline Leakage near Nimzari Naka",
            "desc": "Fresh drinking water pipeline joint has burst near the crossway. Clean drinking water flooding the street and causing low tap pressure in Anand Nagar residences.",
            "cat": "Water supply problems",
            "ward": "Ward 1 - Nimzari Naka & Anand Nagar",
            "loc": "Nimzari Naka, Main Subhash Road Junction",
            "landmark": "Near Nimzari Naka Chowk",
            "priority": "Urgent",
            "status": "Assigned",
            "dept": dept_map["Water Supply"],
            "staff": staff_by_dept[dept_map["Water Supply"]],
            "resolved_at": None,
            "history": [
                (c2_id, None, "Submitted", "Complaint registered by citizen with photo evidence."),
                (admin_id, "Submitted", "Assigned", "Assigned urgently to Water Supply Division. Valve technician deployed.")
            ],
            "notif": "Your complaint regarding pipeline leak at Nimzari Naka has been assigned to Water Supply Dept."
        },
        {
            "num": "SCC-20261011-1003",
            "citizen": c1_id,
            "title": "Overflowing Garbage Bins behind Subhash Chowk Vegetable Market",
            "desc": "Commercial vegetable waste dumpsters have overflowed onto the road. Stray cattle causing traffic obstruction and foul smell affecting market shoppers.",
            "cat": "Garbage collection and sanitation",
            "ward": "Ward 3 - Subhash Chowk & Central Bazar",
            "loc": "Central Vegetable Market Back Lane, Subhash Chowk",
            "landmark": "Near Subhash Chowk Circle",
            "priority": "Medium",
            "status": "Submitted",
            "dept": None,
            "staff": None,
            "resolved_at": None,
            "history": [
                (c1_id, None, "Submitted", "Grievance submitted by citizen via portal.")
            ],
            "notif": "Your sanitation grievance has been queued for municipal review."
        },
        {
            "num": "SCC-20261012-1004",
            "citizen": c1_id,
            "title": "High-Mast Streetlight Outage at Karvand Naka Circle",
            "desc": "The high mast floodlight illumination at the central Karvand circle has been non-functional for 3 consecutive days, creating a complete blind spot for highway traffic at night.",
            "cat": "Streetlight problems",
            "ward": "Ward 2 - Karvand Naka & R.C. Patel Campus Area",
            "loc": "Karvand Naka Circle, Highway Bypass Road",
            "landmark": "Near Karvand Naka Chowk",
            "priority": "Low",
            "status": "Resolved",
            "dept": dept_map["Electrical and Street Lighting"],
            "staff": staff_by_dept[dept_map["Electrical and Street Lighting"]],
            "resolved_at": "2026-10-12 17:00:00",
            "history": [
                (c1_id, None, "Submitted", "Complaint registered."),
                (admin_id, "Submitted", "Assigned", "Assigned to Electrical maintenance supervisor."),
                (admin_id, "Assigned", "In Progress", "High-mast bucket lift vehicle deployed to replace 2x400W LED flood modules."),
                (admin_id, "In Progress", "Resolved", "Replaced burnt LED modules and reset timer switch. Verified operational.")
            ],
            "notif": "Your complaint regarding Karvand Naka high-mast streetlight has been RESOLVED."
        },
        {
            "num": "SCC-20261012-1005",
            "citizen": c2_id,
            "title": "Choked Storm Water Drain causing Stagnation near Warwade Gaothan",
            "desc": "Drainage canal is choked with plastic silt and debris. Light showers lead to stagnant water backing up in front of homes in Galli No. 3.",
            "cat": "Drainage and sewage",
            "ward": "Ward 7 - Warwade Gaothan (Old Town)",
            "loc": "Old Warwade Gaothan, Galli No. 3",
            "landmark": "Near Holkar Wada (Old Gaothan)",
            "priority": "High",
            "status": "In Progress",
            "dept": dept_map["Drainage and Sewerage"],
            "staff": staff_by_dept[dept_map["Drainage and Sewerage"]],
            "resolved_at": None,
            "history": [
                (c2_id, None, "Submitted", "Complaint lodged by citizen."),
                (admin_id, "Submitted", "Assigned", "Assigned to Drainage division."),
                (admin_id, "Assigned", "In Progress", "Suction tanker machine scheduled for drain desilting.")
            ],
            "notif": "Work is in progress on storm drain desilting in Warwade Gaothan."
        }
    ]

    for item in complaints_data:
        cur.execute("SELECT id FROM complaints WHERE complaint_number = ?", (item["num"],))
        existing = cur.fetchone()
        if existing:
            cur.execute("""
                UPDATE complaints
                SET title = ?, description = ?, category = ?, ward = ?, location = ?,
                    landmark = ?, priority = ?, status = ?, department_id = ?, assigned_staff_id = ?
                WHERE id = ?
            """, (
                item["title"], item["desc"], item["cat"], item["ward"], item["loc"],
                item["landmark"], item["priority"], item["status"], item["dept"],
                item["staff"], existing['id']
            ))
            complaint_id = existing['id']
        else:
            cur.execute("""
                INSERT INTO complaints (
                    complaint_number, citizen_id, title, description, category,
                    ward, location, landmark, priority, status, department_id, assigned_staff_id, resolved_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                item["num"], item["citizen"], item["title"], item["desc"], item["cat"],
                item["ward"], item["loc"], item["landmark"], item["priority"], item["status"],
                item["dept"], item["staff"], item["resolved_at"]
            ))
            complaint_id = cur.lastrowid

            # Insert history entries
            for changer, old_st, new_st, remarks in item["history"]:
                cur.execute("""
                    INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
                    VALUES (?, ?, ?, ?, ?)
                """, (complaint_id, changer, old_st, new_st, remarks))

            # Insert notification
            if item["notif"]:
                cur.execute("""
                    INSERT INTO notifications (user_id, complaint_id, title, message, is_read)
                    VALUES (?, ?, ?, ?, 0)
                """, (item["citizen"], complaint_id, f"Complaint Update: {item['num']}", item["notif"]))

    conn.commit()
    print("Database initialization and Shirpur Warwade seeding completed successfully!")
    print("\n========================================================")
    print("SHIRPUR WARWADE MUNICIPAL COUNCIL - ACTIVE ACCOUNTS")
    print("========================================================")
    print("Official Admin:   admin@shirpurmc.gov.in / Admin@shirpur2026")
    print("Legacy Admin:     admin@smartcity.gov   / Admin@123")
    print("Citizen 1 (Patil): rahul.patil@shirpur.in / Citizen@123")
    print("Citizen 2 (Sharma): priya.sharma@shirpur.in / Citizen@123")
    print("Demo Citizen:     citizen@smartcity.gov / Citizen@123")
    print("========================================================\n")
    return conn


if __name__ == '__main__':
    seed_database()

