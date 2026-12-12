import os
import uuid
import secrets
from functools import wraps
from flask import session, redirect, url_for, flash, request, abort, current_app
from werkzeug.utils import secure_filename
from database.db import get_db

def generate_csrf_token():
    """Ensure a CSRF token exists in the current session and return it."""
    if 'csrf_token' not in session:
        session['csrf_token'] = secrets.token_hex(32)
    return session['csrf_token']

def validate_csrf():
    """Verify CSRF token for state-changing HTTP methods."""
    if request.method in ['POST', 'PUT', 'PATCH', 'DELETE']:
        # If testing and csrf disabled
        if current_app.config.get('TESTING') and not current_app.config.get('WTF_CSRF_ENABLED', True):
            return

        expected = session.get('csrf_token')
        received = request.form.get('csrf_token') or request.headers.get('X-CSRF-Token')
        
        if not expected or not received or not secrets.compare_digest(expected, received):
            abort(400, description="Invalid or missing CSRF security token. Please refresh the page and try again.")

def login_required(f):
    """Decorator to require authenticated user session."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash("Please sign in to access this page.", "warning")
            return redirect(url_for('auth.login', next=request.url))
        return f(*args, **kwargs)
    return decorated_function

def citizen_required(f):
    """Decorator to require citizen role."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash("Please sign in as a citizen to access this service.", "warning")
            return redirect(url_for('auth.login', next=request.url))
        if session.get('role') != 'citizen':
            flash("This area is designated for citizen accounts only.", "danger")
            abort(403)
        return f(*args, **kwargs)
    return decorated_function

def department_required(f):
    """Decorator to require department officer role linked to a municipal department."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash("Department Officer login required.", "warning")
            return redirect(url_for('auth.department_login', next=request.url))
        if session.get('role') != 'department':
            flash("Access forbidden: Department Officer privileges required.", "danger")
            abort(403)
        return f(*args, **kwargs)
    return decorated_function

def admin_required(f):
    """Decorator to require administrator role."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            flash("Administrator login required.", "warning")
            return redirect(url_for('auth.admin_login', next=request.url))
        if session.get('role') != 'admin':
            flash("Access forbidden: Administrator privileges required.", "danger")
            abort(403)
        return f(*args, **kwargs)
    return decorated_function

def allowed_file(filename):
    """Verify if the uploaded file has an authorized image extension."""
    if '.' not in filename:
        return False
    ext = filename.rsplit('.', 1)[1].lower()
    return ext in current_app.config['ALLOWED_EXTENSIONS']

def save_uploaded_image(file_storage):
    """
    Validate, sanitize, and save an uploaded image file.
    Returns (saved_filename, None) or (None, error_message).
    """
    if not file_storage or file_storage.filename == '':
        return None, None  # Optional field

    if not allowed_file(file_storage.filename):
        return None, "Invalid file format. Only JPG, JPEG, and PNG images are allowed."

    # Validate file size via stream if needed, or rely on MAX_CONTENT_LENGTH
    orig_name = secure_filename(file_storage.filename)
    ext = orig_name.rsplit('.', 1)[1].lower()
    unique_name = f"{uuid.uuid4().hex}_{int(secrets.randbelow(100000))}.{ext}"

    upload_folder = current_app.config['UPLOAD_FOLDER']
    os.makedirs(upload_folder, exist_ok=True)
    file_path = os.path.join(upload_folder, unique_name)

    try:
        file_storage.save(file_path)
        return unique_name, None
    except Exception as e:
        return None, f"Failed to save image: {str(e)}"

def user_can_access_complaint(complaint, user_id, user_role):
    """Check if the given user is authorized to view this complaint and its attachments."""
    if user_role == 'admin':
        return True
    if user_role == 'department':
        db = get_db()
        officer = db.execute("SELECT department_id FROM users WHERE id = ?", (user_id,)).fetchone()
        return bool(officer and officer['department_id'] and complaint.get('department_id') == officer['department_id'])
    return complaint['citizen_id'] == user_id
