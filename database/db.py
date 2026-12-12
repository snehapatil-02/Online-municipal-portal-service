import sqlite3
import os
import re
from pathlib import Path
from flask import g, current_app
from werkzeug.security import generate_password_hash

SHARED_DEPT_DEMO_PASSWORD = os.environ.get("DEPT_DEMO_PASSWORD", "Dept@shirpur2026")

CORE_DEPARTMENTS = [
    ("Water Supply & Drainage", "Drinking water distribution network, pipeline leaks, underground sewer lines, storm water drains, and manhole repairs."),
    ("Public Works & Roads", "Pothole repairs, asphalt resurfacing, road dividers, speed breakers, footpaths, and municipal civil works."),
    ("Solid Waste & Sanitation", "Door-to-door garbage collection, public dustbins, street sweeping, and solid waste processing."),
    ("Street Lighting & Electrical", "LED streetlights, high-mast illumination, pole maintenance, and municipal electrical safety."),
    ("Property Tax & Assessment", "House tax billing, property assessment, mutation entries, and online municipal tax collection."),
    ("Birth & Death Registration", "Official birth and death certificate issuance, corrections, and civil vital statistics."),
    ("Town Planning & Building Permissions", "Building plan sanctions, occupancy certificates, layout approvals, and zoning compliance."),
    ("Health & Epidemic Control", "Municipal dispensary support, fogging, vector control, vaccination drives, and public hygiene."),
]

DEPT_SLUG_OVERRIDES = {
    "Water Supply & Drainage": ("water-supply-drainage", "Hydraulic & Water Works Engineer", "02563-255012"),
    "Public Works & Roads": ("public-works", "Municipal Civil Engineer (PWD)", "02563-255014"),
    "Solid Waste & Sanitation": ("sanitation", "Chief Sanitary Inspector", "02563-255015"),
    "Street Lighting & Electrical": ("street-lighting", "Junior Electrical Engineer", "02563-255016"),
    "Property Tax & Assessment": ("property-tax", "Tax Superintendent", "02563-255018"),
    "Birth & Death Registration": ("birth-death", "Registrar (Birth & Death)", "02563-255019"),
    "Town Planning & Building Permissions": ("town-planning", "Town Planning Officer", "02563-255020"),
    "Health & Epidemic Control": ("health", "Municipal Health Officer", "02563-255021"),
}


def department_slug(name):
    """Return a clean URL/email slug for a department name."""
    if name in DEPT_SLUG_OVERRIDES:
        return DEPT_SLUG_OVERRIDES[name][0]
    slug = re.sub(r"[^a-z0-9]+", "-", (name or "").lower()).strip("-")
    return slug[:40] or "department"


def ensure_department_officers(conn):
    """
    Ensure every department in `departments` has a seeded `role='department'` user account
    using `<dept_slug>@shirpur.gov.in` and the shared demo password.
    """
    cur = conn.cursor()

    # Ensure core 8 municipal departments exist
    for name, desc in CORE_DEPARTMENTS:
        cur.execute("""
            INSERT INTO departments (name, description, active)
            VALUES (?, ?, 1)
            ON CONFLICT(name) DO UPDATE SET description = COALESCE(departments.description, excluded.description);
        """, (name, desc))

    depts = cur.execute("SELECT id, name FROM departments ORDER BY id ASC").fetchall()
    demo_hash = generate_password_hash(SHARED_DEPT_DEMO_PASSWORD)

    for dept in depts:
        dept_id = dept["id"]
        dept_name = dept["name"]
        slug = department_slug(dept_name)
        email = f"{slug}@shirpur.gov.in"
        _, officer_title, phone = DEPT_SLUG_OVERRIDES.get(
            dept_name, (slug, f"{dept_name} Officer", "02563-255010")
        )

        # Create/sync department officer login user (avoid slug collision across departments)
        existing_for_dept = cur.execute(
            "SELECT id, email FROM users WHERE role = 'department' AND department_id = ?", (dept_id,)
        ).fetchone()
        if not existing_for_dept:
            existing_email = cur.execute(
                "SELECT id, department_id, role FROM users WHERE LOWER(email) = ?", (email.lower(),)
            ).fetchone()
            if existing_email and existing_email["department_id"] != dept_id:
                email = f"{slug}-{dept_id}@shirpur.gov.in"
                existing_email = cur.execute(
                    "SELECT id FROM users WHERE LOWER(email) = ?", (email.lower(),)
                ).fetchone()
            if not existing_email:
                cur.execute("""
                    INSERT INTO users (full_name, email, mobile, password_hash, role, department_id, ward, address, pincode)
                    VALUES (?, ?, ?, ?, 'department', ?, 'Municipal Council Bhavan', 'Main Road, Shirpur', '425405')
                """, (f"{officer_title} ({dept_name})", email, phone, demo_hash, dept_id))

        # Ensure staff directory entry exists
        if not cur.execute("SELECT id FROM staff WHERE department_id = ?", (dept_id,)).fetchone():
            cur.execute("""
                INSERT INTO staff (full_name, email, phone, department_id, active)
                VALUES (?, ?, ?, ?, 1)
            """, (officer_title, email, phone, dept_id))


def get_db_path():
    """Retrieve configured database path from app config or default."""
    try:
        path = current_app.config['DATABASE_PATH']
    except RuntimeError:
        from config import Config
        path = Config.DATABASE_PATH

    if os.environ.get('VERCEL') and path != ':memory:' and not str(path).startswith('/tmp/'):
        return '/tmp/portal.db'
    return path


def get_db(db_path=None):
    """
    Get a database connection.
    In Flask requests, reuses g.db. Outside Flask requests, returns a new connection.
    Enforces foreign keys and returns rows as sqlite3.Row dictionaries.
    """
    path = db_path or get_db_path()
    if os.environ.get('VERCEL') and path != ':memory:' and not str(path).startswith('/tmp/'):
        path = '/tmp/portal.db'
    if path != ':memory:':
        Path(path).parent.mkdir(parents=True, exist_ok=True)

    # Check if inside Flask request context
    has_app_context = False
    try:
        _ = current_app.name
        has_app_context = True
    except RuntimeError:
        has_app_context = False

    if has_app_context:
        if 'db' not in g:
            conn = sqlite3.connect(path)
            conn.row_factory = sqlite3.Row
            conn.execute("PRAGMA foreign_keys = ON;")
            g.db = conn
        return g.db
    else:
        conn = sqlite3.connect(path)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        return conn


# Alias for compatibility with scripts and tools
get_db_connection = get_db


def close_db(e=None):
    """Close the database connection at the end of the request."""
    db = g.pop('db', None)
    if db is not None:
        db.close()


def init_db(db_path=None):
    """Execute schema.sql to initialize database tables, run migrations, and seed department officers."""
    path = db_path or get_db_path()

    # Ensure directory exists for file-based database
    if path != ':memory:':
        Path(path).parent.mkdir(parents=True, exist_ok=True)

    conn = get_db(path)
    cursor = conn.cursor()

    # Apply migrations for pre-existing tables before running schema.sql
    users_meta = cursor.execute(
        "SELECT sql FROM sqlite_master WHERE type='table' AND name='users'"
    ).fetchone()
    if users_meta:
        user_cols = [row['name'] for row in cursor.execute("PRAGMA table_info(users)").fetchall()]
        table_sql = users_meta['sql'] or ''
        needs_user_rebuild = ("'department'" not in table_sql) or ('department_id' not in user_cols)
        if needs_user_rebuild:
            cursor.execute("PRAGMA foreign_keys = OFF;")
            cursor.execute("""
                CREATE TABLE users_new (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    full_name TEXT NOT NULL,
                    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
                    mobile TEXT NOT NULL,
                    password_hash TEXT NOT NULL,
                    role TEXT NOT NULL CHECK(role IN ('citizen', 'department', 'admin')),
                    department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
                    ward TEXT,
                    address TEXT,
                    pincode TEXT DEFAULT '425405',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            dept_select = "department_id" if "department_id" in user_cols else "NULL"
            ward_select = "ward" if "ward" in user_cols else "NULL"
            pincode_select = "pincode" if "pincode" in user_cols else "'425405'"
            cursor.execute(f"""
                INSERT INTO users_new (
                    id, full_name, email, mobile, password_hash, role,
                    department_id, ward, address, pincode, created_at, updated_at
                )
                SELECT
                    id, full_name, email, mobile, password_hash, role,
                    {dept_select}, {ward_select}, address, {pincode_select}, created_at, updated_at
                FROM users
            """)
            cursor.execute("DROP TABLE users;")
            cursor.execute("ALTER TABLE users_new RENAME TO users;")
            cursor.execute("PRAGMA foreign_keys = ON;")

    complaints_meta = cursor.execute(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='complaints'"
    ).fetchone()
    if complaints_meta:
        complaint_cols = [row['name'] for row in cursor.execute("PRAGMA table_info(complaints)").fetchall()]
        if 'ward' not in complaint_cols:
            cursor.execute("ALTER TABLE complaints ADD COLUMN ward TEXT")
        if 'resolution_image_path' not in complaint_cols:
            cursor.execute("ALTER TABLE complaints ADD COLUMN resolution_image_path TEXT")
    conn.commit()

    schema_file = Path(__file__).resolve().parent / 'schema.sql'
    with open(schema_file, 'r', encoding='utf-8') as f:
        conn.executescript(f.read())

    # Seed core departments and Department Officer login accounts during init_db()
    ensure_department_officers(conn)
    conn.commit()
    return conn
