import os
import sys
from pathlib import Path
from werkzeug.security import generate_password_hash

# Ensure project root is in sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

from database.db import init_db, get_db

DEPARTMENTS = [
    ("Roads and Public Works", "Pothole repairs, asphalt resurfacing, road dividers, speed breakers, and paver blocks across Shirpur-Varwade."),
    ("Water Supply", "Water distribution network, pipeline leak repairs, overhead tanks, and water pressure control."),
    ("Sanitation and Garbage Collection", "Door-to-door waste collection, public dustbins, street sweeping, and solid waste management."),
    ("Drainage and Sewerage", "Underground sewer maintenance, storm water drains, manholes, and drainage clearance."),
    ("Electrical and Street Lighting", "LED streetlights, high-mast illumination, maintenance of fixtures, and municipal electrical systems."),
    ("Parks and Public Infrastructure", "Public gardens, children play equipment, civic monuments, and green spaces.")
]

def seed_departments(conn):
    """Seed the 6 municipal departments and placeholder officers."""
    cur = conn.cursor()
    for name, desc in DEPARTMENTS:
        cur.execute("""
            INSERT INTO departments (name, description, active)
            VALUES (?, ?, 1)
            ON CONFLICT(name) DO UPDATE SET description=excluded.description;
        """, (name, desc))

    cur.execute("SELECT id, name FROM departments")
    dept_map = {row['name']: row['id'] for row in cur.fetchall()}

    for dept_name, dept_id in dept_map.items():
        cur.execute("SELECT id FROM staff WHERE department_id = ?", (dept_id,))
        if not cur.fetchone():
            cur.execute("""
                INSERT INTO staff (full_name, email, phone, department_id, active)
                VALUES (?, NULL, NULL, ?, 1)
            """, ("Officer in charge (name pending)", dept_id))

    return dept_map

def seed_demo_data(conn):
    """Seed optional demo users and complaints for testing and development."""
    cur = conn.cursor()
    cur.execute("SELECT id, name FROM departments")
    dept_map = {row['name']: row['id'] for row in cur.fetchall()}

    cur.execute("SELECT id, department_id FROM staff")
    staff_by_dept = {row['department_id']: row['id'] for row in cur.fetchall()}

    # Demo users using reserved .invalid domain
    admin_email = "admin@example.invalid"
    admin_hash = generate_password_hash("Admin@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'admin', 'Ward 24 - Administrative Zone', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("Municipal Council Administrator", admin_email, "+91 98765 00001", admin_hash, "Shirpur-Varwade Municipal Council Office"))

    citizen1_email = "citizen@example.invalid"
    c1_hash = generate_password_hash("Citizen@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'citizen', 'Ward 2 - Karvand Naka', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("Demo Citizen", citizen1_email, "+91 98230 12345", c1_hash, "Karvand Naka, Shirpur"))

    citizen2_email = "sarah@example.invalid"
    c2_hash = generate_password_hash("Citizen@123")
    cur.execute("""
        INSERT INTO users (full_name, email, mobile, password_hash, role, ward, address, pincode)
        VALUES (?, ?, ?, ?, 'citizen', 'Ward 1 - Nimzari Naka', ?, '425405')
        ON CONFLICT(email) DO UPDATE SET password_hash=excluded.password_hash;
    """, ("Secondary Citizen", citizen2_email, "+91 98230 12346", c2_hash, "Nimzari Naka, Shirpur"))

    cur.execute("SELECT id FROM users WHERE email = ?", (admin_email,))
    admin_id = cur.fetchone()['id']

    cur.execute("SELECT id FROM users WHERE email = ?", (citizen1_email,))
    c1_id = cur.fetchone()['id']

    cur.execute("SELECT id FROM users WHERE email = ?", (citizen2_email,))
    c2_id = cur.fetchone()['id']

    # Sample demo complaints
    demo_complaints = [
        {
            "num": "SVN-20261001-1001",
            "citizen": c1_id,
            "title": "Severe Potholes on Main Approach Road",
            "desc": "A continuous stretch of damaged asphalt and multiple deep potholes roughly 5 inches deep have appeared near the main road junction.",
            "cat": "Road damage and potholes",
            "ward": "Ward 2 - Karvand Naka",
            "loc": "Main Approach Road, near College Campus",
            "landmark": "Near Main Junction",
            "priority": "High",
            "status": "In Progress",
            "dept": dept_map.get("Roads and Public Works"),
            "staff": staff_by_dept.get(dept_map.get("Roads and Public Works")),
            "resolved_at": None,
            "history": [
                (c1_id, None, "Submitted", "Complaint registered via municipal portal."),
                (admin_id, "Submitted", "Assigned", "Assigned to PWD division. Road inspection team dispatched."),
                (admin_id, "Assigned", "In Progress", "Paver block and asphalt patching underway.")
            ],
            "notif": "Work is in progress for your complaint regarding road pothole repair."
        },
        {
            "num": "SVN-20261001-1002",
            "citizen": c2_id,
            "title": "Drinking Water Feeder Pipeline Leakage",
            "desc": "Fresh drinking water pipeline joint has burst near the crossway. Clean drinking water flooding the street and causing low tap pressure.",
            "cat": "Water supply problems",
            "ward": "Ward 1 - Nimzari Naka",
            "loc": "Nimzari Naka, Main Junction",
            "landmark": "Near Chowk",
            "priority": "Urgent",
            "status": "Assigned",
            "dept": dept_map.get("Water Supply"),
            "staff": staff_by_dept.get(dept_map.get("Water Supply")),
            "resolved_at": None,
            "history": [
                (c2_id, None, "Submitted", "Complaint registered by citizen with photo evidence."),
                (admin_id, "Submitted", "Assigned", "Assigned urgently to Water Supply Division.")
            ],
            "notif": "Your complaint regarding pipeline leak has been assigned to Water Supply Dept."
        },
        {
            "num": "SVN-20261001-1003",
            "citizen": c1_id,
            "title": "Overflowing Garbage Bins behind Vegetable Market",
            "desc": "Commercial vegetable waste dumpsters have overflowed onto the road. Waste collection vehicle requested.",
            "cat": "Garbage collection and sanitation",
            "ward": "Ward 3 - Central Bazar",
            "loc": "Central Vegetable Market Back Lane",
            "landmark": "Near Circle",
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
            "num": "SVN-20261001-1004",
            "citizen": c1_id,
            "title": "High-Mast Streetlight Outage at Main Chowk",
            "desc": "The high mast floodlight illumination at the central circle has been non-functional for 3 consecutive days.",
            "cat": "Streetlight problems",
            "ward": "Ward 2 - Karvand Naka",
            "loc": "Central Circle, Bypass Road",
            "landmark": "Near Chowk",
            "priority": "Low",
            "status": "Resolved",
            "dept": dept_map.get("Electrical and Street Lighting"),
            "staff": staff_by_dept.get(dept_map.get("Electrical and Street Lighting")),
            "resolved_at": "2026-10-12 17:00:00",
            "history": [
                (c1_id, None, "Submitted", "Complaint registered."),
                (admin_id, "Submitted", "Assigned", "Assigned to Electrical maintenance supervisor."),
                (admin_id, "Assigned", "In Progress", "High-mast bucket lift vehicle deployed to replace flood modules."),
                (admin_id, "In Progress", "Resolved", "Replaced burnt LED modules and reset timer switch. Verified operational.")
            ],
            "notif": "Your complaint regarding high-mast streetlight has been RESOLVED."
        },
        {
            "num": "SVN-20261001-1005",
            "citizen": c2_id,
            "title": "Choked Storm Water Drain causing Stagnation",
            "desc": "Drainage canal is choked with silt and debris. Light showers lead to stagnant water backing up in front of homes.",
            "cat": "Drainage and sewage",
            "ward": "Ward 7 - Warwade Gaothan",
            "loc": "Old Warwade Gaothan, Galli No. 3",
            "landmark": "Near Old Gaothan",
            "priority": "High",
            "status": "In Progress",
            "dept": dept_map.get("Drainage and Sewerage"),
            "staff": staff_by_dept.get(dept_map.get("Drainage and Sewerage")),
            "resolved_at": None,
            "history": [
                (c2_id, None, "Submitted", "Complaint lodged by citizen."),
                (admin_id, "Submitted", "Assigned", "Assigned to Drainage division."),
                (admin_id, "Assigned", "In Progress", "Suction tanker machine scheduled for drain desilting.")
            ],
            "notif": "Work is in progress on storm drain desilting in Warwade Gaothan."
        }
    ]

    for item in demo_complaints:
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


def seed_database(db_path=None, include_demo=False):
    """Seed the database with Shirpur-Varwade Municipal Council departments and placeholder officers."""
    conn = init_db(db_path)
    seed_departments(conn)

    if include_demo:
        seed_demo_data(conn)

    conn.commit()
    print("Database initialization and Shirpur-Varwade Municipal Council department seeding completed successfully.")
    return conn


if __name__ == '__main__':
    include_demo = '--demo' in sys.argv
    seed_database(include_demo=include_demo)
