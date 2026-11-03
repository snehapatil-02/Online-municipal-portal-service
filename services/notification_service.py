from database.db import get_db

def create_notification(user_id, complaint_id, title, message):
    """Create an in-app notification for a user."""
    db = get_db()
    try:
        cur = db.execute("""
            INSERT INTO notifications (user_id, complaint_id, title, message, is_read)
            VALUES (?, ?, ?, ?, 0)
        """, (user_id, complaint_id, title, message))
        db.commit()
        return cur.lastrowid
    except Exception as e:
        db.rollback()
        print(f"Error creating notification: {e}")
        return None

def get_user_notifications(user_id, limit=20, unread_only=False):
    """Retrieve notifications for a user."""
    db = get_db()
    query = """
        SELECT n.*, c.complaint_number, c.title AS complaint_title
        FROM notifications n
        LEFT JOIN complaints c ON n.complaint_id = c.id
        WHERE n.user_id = ?
    """
    params = [user_id]
    if unread_only:
        query += " AND n.is_read = 0"
    query += " ORDER BY n.created_at DESC, n.id DESC LIMIT ?"
    params.append(limit)

    rows = db.execute(query, params).fetchall()
    return [dict(r) for r in rows]

def get_unread_notification_count(user_id):
    """Count of unread notifications for a user."""
    if not user_id:
        return 0
    db = get_db()
    row = db.execute("SELECT COUNT(*) AS cnt FROM notifications WHERE user_id = ? AND is_read = 0", (user_id,)).fetchone()
    return row['cnt'] if row else 0

def mark_notification_as_read(notification_id, user_id):
    """Mark a specific notification as read."""
    db = get_db()
    db.execute("UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?", (notification_id, user_id))
    db.commit()
    return True

def mark_all_notifications_as_read(user_id):
    """Mark all notifications for a user as read."""
    db = get_db()
    db.execute("UPDATE notifications SET is_read = 1 WHERE user_id = ?", (user_id,))
    db.commit()
    return True
