from database.db import get_db, ensure_department_officers

def get_all_departments(include_inactive=True):
    """Retrieve all municipal departments with complaint counts."""
    db = get_db()
    query = """
        SELECT 
            d.*,
            COUNT(c.id) AS complaint_count,
            COUNT(DISTINCT s.id) AS staff_count
        FROM departments d
        LEFT JOIN complaints c ON d.id = c.department_id
        LEFT JOIN staff s ON d.id = s.department_id AND s.active = 1
    """
    if not include_inactive:
        query += " WHERE d.active = 1"
    query += " GROUP BY d.id ORDER BY d.name ASC"
    
    rows = db.execute(query).fetchall()
    return [dict(r) for r in rows]

def get_department_by_id(dept_id):
    """Retrieve single department by ID."""
    db = get_db()
    row = db.execute("SELECT * FROM departments WHERE id = ?", (dept_id,)).fetchone()
    return dict(row) if row else None

def create_department(name, description=""):
    """Create a new municipal department."""
    clean_name = name.strip()
    if not clean_name:
        return None, "Department name is required."

    db = get_db()
    existing = db.execute("SELECT id FROM departments WHERE name = ?", (clean_name,)).fetchone()
    if existing:
        return None, f"Department '{clean_name}' already exists."

    try:
        cur = db.execute("""
            INSERT INTO departments (name, description, active)
            VALUES (?, ?, 1)
        """, (clean_name, description.strip() if description else ""))
        new_id = cur.lastrowid
        ensure_department_officers(db)
        db.commit()
        return new_id, None
    except Exception as e:
        db.rollback()
        return None, f"Error creating department: {str(e)}"

def update_department(dept_id, name, description, active):
    """Update department information and active status."""
    clean_name = name.strip()
    if not clean_name:
        return False, "Department name cannot be empty."

    db = get_db()
    existing = db.execute("SELECT id FROM departments WHERE name = ? AND id != ?", (clean_name, dept_id)).fetchone()
    if existing:
        return False, f"Another department already uses the name '{clean_name}'."

    try:
        db.execute("""
            UPDATE departments
            SET name = ?, description = ?, active = ?
            WHERE id = ?
        """, (clean_name, description.strip() if description else "", 1 if active else 0, dept_id))
        db.commit()
        return True, "Department updated successfully."
    except Exception as e:
        db.rollback()
        return False, f"Failed to update department: {str(e)}"

def toggle_department_status(dept_id):
    """Toggle department active state between 1 and 0."""
    db = get_db()
    dept = db.execute("SELECT active FROM departments WHERE id = ?", (dept_id,)).fetchone()
    if not dept:
        return False, "Department not found."

    new_status = 0 if dept['active'] == 1 else 1
    db.execute("UPDATE departments SET active = ? WHERE id = ?", (new_status, dept_id))
    db.commit()
    return True, f"Department status changed to {'Active' if new_status else 'Inactive'}."

def get_department_staff(dept_id=None, active_only=True):
    """Retrieve staff members, optionally filtered by department."""
    db = get_db()
    query = """
        SELECT s.*, d.name AS department_name
        FROM staff s
        JOIN departments d ON s.department_id = d.id
    """
    conditions = []
    params = []
    if dept_id:
        conditions.append("s.department_id = ?")
        params.append(dept_id)
    if active_only:
        conditions.append("s.active = 1")

    if conditions:
        query += " WHERE " + " AND ".join(conditions)
    query += " ORDER BY s.full_name ASC"

    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]

def create_staff_member(full_name, email, phone, department_id):
    """Add a staff member to a department."""
    if not full_name or not email:
        return None, "Full name and email are required."

    db = get_db()
    try:
        cur = db.execute("""
            INSERT INTO staff (full_name, email, phone, department_id, active)
            VALUES (?, ?, ?, ?, 1)
        """, (full_name.strip(), email.strip().lower(), phone.strip() if phone else "", department_id))
        db.commit()
        return cur.lastrowid, None
    except Exception as e:
        db.rollback()
        return None, f"Failed to create staff member: {str(e)}"
