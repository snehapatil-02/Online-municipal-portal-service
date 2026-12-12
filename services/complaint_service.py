import datetime
import random
import string
from database.db import get_db
from services.notification_service import create_notification

CATEGORIES = [
    "Road damage and potholes",
    "Water supply problems",
    "Drainage and sewage",
    "Garbage collection and sanitation",
    "Streetlight problems",
    "Public infrastructure damage",
    "Public park and public property issues",
    "Other municipal issues"
]

PRIORITIES = ["Low", "Medium", "High", "Urgent"]
STATUSES = ["Submitted", "Assigned", "In Progress", "Resolved"]

VALID_TRANSITIONS = {
    "Submitted": ["Assigned", "In Progress"],
    "Assigned": ["In Progress", "Resolved"],
    "In Progress": ["Resolved", "Assigned"],
    "Resolved": ["In Progress"]  # Admin reopening
}

# Frequently referenced landmarks across Shirpur Warwade for pinpointing complaints
SHIRPUR_LANDMARKS = [
    "Near Nimzari Naka Chowk",
    "Near Karvand Naka Chowk",
    "Near Subhash Chowk Circle",
    "Opposite Shirpur Warwade Nagar Parishad Office",
    "Near Sub-District Cottage Hospital",
    "Near ST Bus Stand Shirpur",
    "Near R.C. Patel Educational Campus",
    "Near Mukesh Patel CBSE School",
    "Near Sri Balaji Temple",
    "Near Chhatrapati Shivaji Maharaj Statue",
    "Near Dr. Babasaheb Ambedkar Statue",
    "Near Holkar Wada (Old Gaothan)",
    "Near Amba Mata Mandir",
    "Near Bhavani Mata Mandir",
    "Near Mumbai-Agra Highway Bridge (NH-52)",
    "Near Arunavati River Bridge",
    "Near MSEDCL (Mahavitaran) Sub-Division Office",
    "Near Central Vegetable Market"
]

def generate_complaint_number():
    """Generate a unique complaint reference number like SVN-20261010-4A8F."""
    db = get_db()
    today_str = datetime.datetime.now().strftime("%Y%m%d")
    for _ in range(20):
        suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=4))
        candidate = f"SVN-{today_str}-{suffix}"
        row = db.execute("SELECT id FROM complaints WHERE complaint_number = ?", (candidate,)).fetchone()
        if not row:
            return candidate
    return f"SVN-{today_str}-{random.randint(1000, 9999)}"

def create_complaint(citizen_id, title, description, category, location, landmark="", priority="Medium", image_path=None, ward=""):
    """
    Register a new complaint by a citizen with ward routing.
    Automatically generates unique reference number, adds audit log and notification.
    """
    if category not in CATEGORIES:
        category = "Other municipal issues"
    if priority not in PRIORITIES:
        priority = "Medium"

    comp_num = generate_complaint_number()
    db = get_db()
    try:
        cur = db.execute("""
            INSERT INTO complaints (
                complaint_number, citizen_id, title, description, category,
                ward, location, landmark, priority, status, image_path
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Submitted', ?)
        """, (
            comp_num, citizen_id, title.strip(), description.strip(), category,
            ward.strip() if ward else "", location.strip(), landmark.strip() if landmark else "", priority, image_path
        ))
        complaint_id = cur.lastrowid


        # Initial history entry
        db.execute("""
            INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
            VALUES (?, ?, NULL, 'Submitted', 'Complaint submitted via Shirpur-Varwade Municipal Council portal.')
        """, (complaint_id, citizen_id))

        db.commit()

        # Notification to citizen
        create_notification(
            user_id=citizen_id,
            complaint_id=complaint_id,
            title=f"Complaint Registered: {comp_num}",
            message=f"Your complaint '{title}' was submitted successfully and is queued for municipal review."
        )

        return get_complaint_by_id(complaint_id), None
    except Exception as e:
        db.rollback()
        return None, f"Failed to submit complaint: {str(e)}"

def get_complaint_by_id(complaint_id):
    """Retrieve full complaint details with department, citizen, and staff info."""
    db = get_db()
    query = """
        SELECT 
            c.*,
            u.full_name AS citizen_name,
            u.email AS citizen_email,
            u.mobile AS citizen_mobile,
            d.name AS department_name,
            s.full_name AS staff_name,
            s.email AS staff_email
        FROM complaints c
        JOIN users u ON c.citizen_id = u.id
        LEFT JOIN departments d ON c.department_id = d.id
        LEFT JOIN staff s ON c.assigned_staff_id = s.id
        WHERE c.id = ?
    """
    row = db.execute(query, (complaint_id,)).fetchone()
    return dict(row) if row else None

def get_complaint_by_number(complaint_number):
    """Retrieve full complaint details by its reference number."""
    db = get_db()
    query = """
        SELECT 
            c.*,
            u.full_name AS citizen_name,
            u.email AS citizen_email,
            u.mobile AS citizen_mobile,
            d.name AS department_name,
            s.full_name AS staff_name,
            s.email AS staff_email
        FROM complaints c
        JOIN users u ON c.citizen_id = u.id
        LEFT JOIN departments d ON c.department_id = d.id
        LEFT JOIN staff s ON c.assigned_staff_id = s.id
        WHERE c.complaint_number = ?
    """
    row = db.execute(query, (complaint_number.strip(),)).fetchone()
    return dict(row) if row else None

def get_complaint_history(complaint_id):
    """Retrieve chronological status timeline with user names and roles."""
    db = get_db()
    query = """
        SELECT 
            ch.*,
            u.full_name AS changed_by_name,
            u.role AS changed_by_role
        FROM complaint_history ch
        JOIN users u ON ch.changed_by = u.id
        WHERE ch.complaint_id = ?
        ORDER BY ch.changed_at ASC, ch.id ASC
    """
    rows = db.execute(query, (complaint_id,)).fetchall()
    return [dict(r) for r in rows]

def get_citizen_complaints(citizen_id, search=None, status=None, category=None, sort_by='created_at', sort_order='desc', page=1, per_page=10):
    """
    Retrieve paginated, filterable complaint list for a specific citizen.
    Guarantees isolation: only returns records for the provided citizen_id.
    """
    db = get_db()
    where_clauses = ["c.citizen_id = ?"]
    params = [citizen_id]

    if search:
        s = f"%{search.strip()}%"
        where_clauses.append("(c.complaint_number LIKE ? OR c.title LIKE ? OR c.location LIKE ?)")
        params.extend([s, s, s])

    if status in ('unresolved', 'pending'):
        where_clauses.append("c.status IN ('Submitted', 'Assigned', 'In Progress')")
    elif status and status != 'all':
        where_clauses.append("c.status = ?")
        params.append(status)

    if category and category != 'all':
        where_clauses.append("c.category = ?")
        params.append(category)

    where_sql = " AND ".join(where_clauses)

    # Count total
    count_sql = f"SELECT COUNT(*) AS total FROM complaints c WHERE {where_sql}"
    total = db.execute(count_sql, params).fetchone()['total']

    # Sorting
    valid_sort_cols = {'created_at': 'c.created_at', 'updated_at': 'c.updated_at', 'status': 'c.status', 'priority': 'c.priority'}
    col = valid_sort_cols.get(sort_by, 'c.created_at')
    direction = 'ASC' if sort_order.lower() == 'asc' else 'DESC'

    offset = max(0, (page - 1) * per_page)
    data_sql = f"""
        SELECT 
            c.*,
            d.name AS department_name
        FROM complaints c
        LEFT JOIN departments d ON c.department_id = d.id
        WHERE {where_sql}
        ORDER BY {col} {direction}
        LIMIT ? OFFSET ?
    """
    rows = db.execute(data_sql, params + [per_page, offset]).fetchall()
    return [dict(r) for r in rows], total

def get_all_complaints(search=None, status=None, category=None, priority=None, department_id=None, date_from=None, date_to=None, sort_by='created_at', sort_order='desc', page=1, per_page=10):
    """
    Retrieve paginated and filtered complaints for administrator dashboard.
    """
    db = get_db()
    where_clauses = ["1=1"]
    params = []

    if search:
        s = f"%{search.strip()}%"
        where_clauses.append("(c.complaint_number LIKE ? OR c.title LIKE ? OR c.location LIKE ? OR u.full_name LIKE ?)")
        params.extend([s, s, s, s])

    if status in ('unresolved', 'pending'):
        where_clauses.append("c.status IN ('Submitted', 'Assigned', 'In Progress')")
    elif status and status != 'all':
        where_clauses.append("c.status = ?")
        params.append(status)

    if category and category != 'all':
        where_clauses.append("c.category = ?")
        params.append(category)

    if priority and priority != 'all':
        where_clauses.append("c.priority = ?")
        params.append(priority)

    if department_id and department_id != 'all':
        where_clauses.append("c.department_id = ?")
        params.append(department_id)

    if date_from:
        where_clauses.append("date(c.created_at) >= date(?)")
        params.append(date_from)

    if date_to:
        where_clauses.append("date(c.created_at) <= date(?)")
        params.append(date_to)

    where_sql = " AND ".join(where_clauses)

    count_sql = f"""
        SELECT COUNT(*) AS total 
        FROM complaints c
        JOIN users u ON c.citizen_id = u.id
        WHERE {where_sql}
    """
    total = db.execute(count_sql, params).fetchone()['total']

    valid_sort_cols = {
        'created_at': 'c.created_at',
        'updated_at': 'c.updated_at',
        'status': 'c.status',
        'priority': 'c.priority',
        'complaint_number': 'c.complaint_number'
    }
    col = valid_sort_cols.get(sort_by, 'c.created_at')
    direction = 'ASC' if sort_order.lower() == 'asc' else 'DESC'

    offset = max(0, (page - 1) * per_page)
    data_sql = f"""
        SELECT 
            c.*,
            u.full_name AS citizen_name,
            u.email AS citizen_email,
            u.mobile AS citizen_mobile,
            d.name AS department_name,
            s.full_name AS staff_name,
            (
                SELECT ch.remarks
                FROM complaint_history ch
                JOIN users cu ON ch.changed_by = cu.id
                WHERE ch.complaint_id = c.id AND cu.role = 'department'
                ORDER BY ch.changed_at DESC, ch.id DESC
                LIMIT 1
            ) AS latest_dept_remark,
            (
                SELECT cu.full_name
                FROM complaint_history ch
                JOIN users cu ON ch.changed_by = cu.id
                WHERE ch.complaint_id = c.id AND cu.role = 'department'
                ORDER BY ch.changed_at DESC, ch.id DESC
                LIMIT 1
            ) AS latest_dept_officer,
            (
                SELECT ch.changed_at
                FROM complaint_history ch
                JOIN users cu ON ch.changed_by = cu.id
                WHERE ch.complaint_id = c.id AND cu.role = 'department'
                ORDER BY ch.changed_at DESC, ch.id DESC
                LIMIT 1
            ) AS latest_dept_remark_at,
            (
                SELECT ch.remarks
                FROM complaint_history ch
                WHERE ch.complaint_id = c.id
                ORDER BY ch.changed_at DESC, ch.id DESC
                LIMIT 1
            ) AS latest_remark
        FROM complaints c
        JOIN users u ON c.citizen_id = u.id
        LEFT JOIN departments d ON c.department_id = d.id
        LEFT JOIN staff s ON c.assigned_staff_id = s.id
        WHERE {where_sql}
        ORDER BY {col} {direction}
        LIMIT ? OFFSET ?
    """
    rows = db.execute(data_sql, params + [per_page, offset]).fetchall()
    return [dict(r) for r in rows], total

def update_complaint_status(complaint_id, admin_id, new_status, remarks=""):
    """
    Update complaint status, validate lifecycle transition, update timestamp and audit log.
    """
    if new_status not in STATUSES:
        return False, f"Invalid status '{new_status}'."

    complaint = get_complaint_by_id(complaint_id)
    if not complaint:
        return False, "Complaint not found."

    old_status = complaint['status']
    if old_status == new_status:
        return False, f"Complaint is already in '{new_status}' status."

    # Validate transition
    allowed = VALID_TRANSITIONS.get(old_status, [])
    if new_status not in allowed:
        return False, f"Invalid transition from '{old_status}' to '{new_status}'. Allowed transitions: {', '.join(allowed)}."

    db = get_db()
    try:
        if new_status == 'Resolved':
            db.execute("""
                UPDATE complaints 
                SET status = ?, resolved_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            """, (new_status, complaint_id))
        else:
            # Reopening or moving back
            db.execute("""
                UPDATE complaints 
                SET status = ?, resolved_at = NULL, updated_at = CURRENT_TIMESTAMP
                WHERE id = ?
            """, (new_status, complaint_id))

        # Add history audit entry
        note = remarks.strip() if remarks else f"Status changed from {old_status} to {new_status}."
        db.execute("""
            INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
            VALUES (?, ?, ?, ?, ?)
        """, (complaint_id, admin_id, old_status, new_status, note))

        db.commit()

        # Send notification to citizen
        notif_msg = f"Your complaint '{complaint['title']}' ({complaint['complaint_number']}) status was updated to '{new_status}'."
        if remarks:
            notif_msg += f" Note: {remarks}"
        create_notification(
            user_id=complaint['citizen_id'],
            complaint_id=complaint_id,
            title=f"Status Update: {new_status}",
            message=notif_msg
        )

        return True, f"Status updated to '{new_status}' successfully."
    except Exception as e:
        db.rollback()
        return False, f"Database error updating status: {str(e)}"

def assign_complaint(complaint_id, admin_id, department_id, staff_id=None, remarks=""):
    """
    Assign complaint to a municipal department and optionally specific staff member.
    Automatically advances status to 'Assigned' if currently 'Submitted'.
    """
    complaint = get_complaint_by_id(complaint_id)
    if not complaint:
        return False, "Complaint not found."

    db = get_db()
    # Check department exists and active
    dept = db.execute("SELECT name FROM departments WHERE id = ?", (department_id,)).fetchone()
    if not dept:
        return False, "Selected department does not exist."

    # Staff validation if provided
    staff_name = None
    if staff_id:
        st = db.execute("SELECT full_name FROM staff WHERE id = ? AND department_id = ?", (staff_id, department_id)).fetchone()
        if not st:
            return False, "Selected staff member does not belong to this department."
        staff_name = st['full_name']

    old_status = complaint['status']
    new_status = 'Assigned' if old_status == 'Submitted' else old_status

    try:
        db.execute("""
            UPDATE complaints
            SET department_id = ?, assigned_staff_id = ?, status = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        """, (department_id, staff_id if staff_id else None, new_status, complaint_id))

        desc = f"Assigned to {dept['name']}"
        if staff_name:
            desc += f" (Officer: {staff_name})"
        if remarks:
            desc += f". Note: {remarks.strip()}"

        db.execute("""
            INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
            VALUES (?, ?, ?, ?, ?)
        """, (complaint_id, admin_id, old_status, new_status, desc))

        db.commit()

        # Send notification to citizen
        create_notification(
            user_id=complaint['citizen_id'],
            complaint_id=complaint_id,
            title="Department Assigned",
            message=f"Your complaint '{complaint['title']}' has been assigned to '{dept['name']}'."
        )

        return True, f"Complaint assigned to {dept['name']} successfully."
    except Exception as e:
        db.rollback()
        return False, f"Failed to assign complaint: {str(e)}"

def update_complaint_details(complaint_id, admin_id, priority=None, category=None, remarks=""):
    """Allow administrator to update priority and category if needed with audit trail."""
    complaint = get_complaint_by_id(complaint_id)
    if not complaint:
        return False, "Complaint not found."

    updates = []
    params = []
    changes_desc = []

    if priority and priority in PRIORITIES and priority != complaint['priority']:
        updates.append("priority = ?")
        params.append(priority)
        changes_desc.append(f"Priority changed from {complaint['priority']} to {priority}")

    if category and category in CATEGORIES and category != complaint['category']:
        updates.append("category = ?")
        params.append(category)
        changes_desc.append(f"Category reclassified from '{complaint['category']}' to '{category}'")

    if not updates:
        return True, "No modifications needed."

    updates.append("updated_at = CURRENT_TIMESTAMP")
    params.append(complaint_id)

    db = get_db()
    try:
        db.execute(f"UPDATE complaints SET {', '.join(updates)} WHERE id = ?", params)
        
        full_note = "; ".join(changes_desc)
        if remarks:
            full_note += f". Note: {remarks.strip()}"

        db.execute("""
            INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
            VALUES (?, ?, ?, ?, ?)
        """, (complaint_id, admin_id, complaint['status'], complaint['status'], full_note))

        db.commit()
        return True, "Complaint details updated successfully."
    except Exception as e:
        db.rollback()
        return False, f"Failed to update details: {str(e)}"

def get_citizen_stats(citizen_id):
    """Aggregate complaint statistics for citizen dashboard."""
    db = get_db()
    total = db.execute("SELECT COUNT(*) as c FROM complaints WHERE citizen_id = ?", (citizen_id,)).fetchone()['c']
    submitted = db.execute("SELECT COUNT(*) as c FROM complaints WHERE citizen_id = ? AND status = 'Submitted'", (citizen_id,)).fetchone()['c']
    in_progress = db.execute("SELECT COUNT(*) as c FROM complaints WHERE citizen_id = ? AND status IN ('Assigned', 'In Progress')", (citizen_id,)).fetchone()['c']
    resolved = db.execute("SELECT COUNT(*) as c FROM complaints WHERE citizen_id = ? AND status = 'Resolved'", (citizen_id,)).fetchone()['c']

    return {
        'total': total,
        'submitted': submitted,
        'in_progress': in_progress,
        'resolved': resolved
    }

def get_admin_stats():
    """Aggregate comprehensive municipal statistics and chart data."""
    db = get_db()
    
    total = db.execute("SELECT COUNT(*) as c FROM complaints").fetchone()['c']
    submitted = db.execute("SELECT COUNT(*) as c FROM complaints WHERE status = 'Submitted'").fetchone()['c']
    unassigned = db.execute("SELECT COUNT(*) as c FROM complaints WHERE department_id IS NULL").fetchone()['c']
    assigned = db.execute("SELECT COUNT(*) as c FROM complaints WHERE status = 'Assigned'").fetchone()['c']
    in_progress = db.execute("SELECT COUNT(*) as c FROM complaints WHERE status = 'In Progress'").fetchone()['c']
    resolved = db.execute("SELECT COUNT(*) as c FROM complaints WHERE status = 'Resolved'").fetchone()['c']
    high_priority = db.execute("SELECT COUNT(*) as c FROM complaints WHERE priority IN ('High', 'Urgent')").fetchone()['c']

    # Chart 1: Status Distribution
    status_rows = db.execute("""
        SELECT status, COUNT(*) as count 
        FROM complaints 
        GROUP BY status
    """).fetchall()
    status_map = {s: 0 for s in STATUSES}
    for r in status_rows:
        status_map[r['status']] = r['count']

    # Chart 2: Category Distribution
    cat_rows = db.execute("""
        SELECT category, COUNT(*) as count 
        FROM complaints 
        GROUP BY category 
        ORDER BY count DESC
    """).fetchall()
    categories_data = [{'category': r['category'], 'count': r['count']} for r in cat_rows]

    # Chart 3: Department breakdown
    dept_rows = db.execute("""
        SELECT d.name, COUNT(c.id) as count
        FROM departments d
        LEFT JOIN complaints c ON d.id = c.department_id
        GROUP BY d.id
        ORDER BY count DESC
    """).fetchall()
    dept_data = [{'department': r['name'], 'count': r['count']} for r in dept_rows]

    # Recent activity feed
    activity_rows = db.execute("""
        SELECT 
            ch.*,
            c.complaint_number,
            c.title AS complaint_title,
            u.full_name AS changer_name,
            u.role AS changer_role
        FROM complaint_history ch
        JOIN complaints c ON ch.complaint_id = c.id
        JOIN users u ON ch.changed_by = u.id
        ORDER BY ch.changed_at DESC, ch.id DESC
        LIMIT 8
    """).fetchall()

    return {
        'total': total,
        'submitted': submitted,
        'unassigned': unassigned,
        'assigned': assigned,
        'in_progress': in_progress,
        'resolved': resolved,
        'high_priority': high_priority,
        'status_distribution': status_map,
        'category_distribution': categories_data,
        'department_distribution': dept_data,
        'recent_activity': [dict(a) for a in activity_rows]
    }


def get_department_stats(department_id):
    """Aggregate KPI counts strictly for a single municipal department."""
    db = get_db()
    assigned = db.execute(
        "SELECT COUNT(*) AS c FROM complaints WHERE department_id = ? AND status = 'Assigned'",
        (department_id,)
    ).fetchone()['c']
    in_progress = db.execute(
        "SELECT COUNT(*) AS c FROM complaints WHERE department_id = ? AND status = 'In Progress'",
        (department_id,)
    ).fetchone()['c']
    resolved = db.execute(
        "SELECT COUNT(*) AS c FROM complaints WHERE department_id = ? AND status = 'Resolved'",
        (department_id,)
    ).fetchone()['c']
    total = db.execute(
        "SELECT COUNT(*) AS c FROM complaints WHERE department_id = ?",
        (department_id,)
    ).fetchone()['c']

    return {
        'assigned': assigned,
        'in_progress': in_progress,
        'resolved': resolved,
        'total': total
    }


def get_department_complaints(department_id, status='all', search=None):
    """
    Retrieve complaints assigned ONLY to the specified department_id.
    Includes citizen contact details and the latest officer/admin remark.
    """
    db = get_db()
    where_clauses = ["c.department_id = ?"]
    params = [department_id]

    if status in ('unresolved', 'pending'):
        where_clauses.append("c.status IN ('Submitted', 'Assigned', 'In Progress')")
    elif status and status != 'all':
        where_clauses.append("c.status = ?")
        params.append(status)

    if search and search.strip():
        s = f"%{search.strip()}%"
        where_clauses.append("(c.complaint_number LIKE ? OR c.title LIKE ? OR c.location LIKE ? OR u.full_name LIKE ?)")
        params.extend([s, s, s, s])

    where_sql = " AND ".join(where_clauses)
    rows = db.execute(f"""
        SELECT
            c.*,
            u.full_name AS citizen_name,
            u.mobile AS citizen_mobile,
            u.email AS citizen_email,
            d.name AS department_name,
            (
                SELECT ch.remarks
                FROM complaint_history ch
                WHERE ch.complaint_id = c.id
                ORDER BY ch.changed_at DESC, ch.id DESC
                LIMIT 1
            ) AS latest_remark
        FROM complaints c
        JOIN users u ON c.citizen_id = u.id
        LEFT JOIN departments d ON c.department_id = d.id
        WHERE {where_sql}
        ORDER BY
            CASE c.status
                WHEN 'Assigned' THEN 1
                WHEN 'In Progress' THEN 2
                WHEN 'Submitted' THEN 3
                ELSE 4
            END ASC,
            CASE c.priority
                WHEN 'Urgent' THEN 1
                WHEN 'High' THEN 2
                WHEN 'Medium' THEN 3
                ELSE 4
            END ASC,
            c.updated_at DESC
    """, params).fetchall()
    return [dict(r) for r in rows]


def update_complaint_by_department(complaint_id, officer_id, department_id, new_status, remarks="", resolution_image_path=None):
    """
    Update complaint status ('In Progress' or 'Resolved') by an authorized Department Officer,
    record field remarks + optional resolution photo, append complaint_history, and notify citizen.
    """
    if new_status not in ('In Progress', 'Resolved'):
        return False, "Department officers may only update status to 'In Progress' or 'Resolved'."

    complaint = get_complaint_by_id(complaint_id)
    if not complaint:
        return False, "Complaint not found."

    if complaint.get('department_id') != department_id:
        return False, "Access denied: This complaint is not assigned to your department."

    clean_remarks = (remarks or '').strip()
    if not clean_remarks:
        return False, "Please enter field inspection or resolution remarks."

    old_status = complaint['status']
    db = get_db()
    try:
        if new_status == 'Resolved':
            if resolution_image_path:
                db.execute("""
                    UPDATE complaints
                    SET status = ?, resolution_image_path = ?, resolved_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, (new_status, resolution_image_path, complaint_id))
            else:
                db.execute("""
                    UPDATE complaints
                    SET status = ?, resolved_at = CURRENT_TIMESTAMP, updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, (new_status, complaint_id))
        else:
            if resolution_image_path:
                db.execute("""
                    UPDATE complaints
                    SET status = ?, resolution_image_path = ?, resolved_at = NULL, updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, (new_status, resolution_image_path, complaint_id))
            else:
                db.execute("""
                    UPDATE complaints
                    SET status = ?, resolved_at = NULL, updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                """, (new_status, complaint_id))

        history_note = clean_remarks
        if resolution_image_path:
            history_note += " [Field resolution photo attached]"

        db.execute("""
            INSERT INTO complaint_history (complaint_id, changed_by, old_status, new_status, remarks)
            VALUES (?, ?, ?, ?, ?)
        """, (complaint_id, officer_id, old_status, new_status, history_note))

        db.commit()

        dept_label = complaint.get('department_name') or 'Municipal Department'
        create_notification(
            user_id=complaint['citizen_id'],
            complaint_id=complaint_id,
            title=f"Department Update ({new_status}): {complaint['complaint_number']}",
            message=f"{dept_label} updated '{complaint['title']}' to {new_status}. Remarks: {clean_remarks}"
        )

        return True, f"Complaint {complaint['complaint_number']} updated to '{new_status}' successfully."
    except Exception as e:
        db.rollback()
        return False, f"Failed to update complaint: {str(e)}"
