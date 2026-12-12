import os
from flask import (
    Blueprint, render_template, request, redirect, url_for,
    session, flash, abort, send_from_directory, current_app
)
from routes.utils import citizen_required, login_required, save_uploaded_image, user_can_access_complaint
from services.auth_service import SHIRPUR_WARDS, get_user_by_id
from services.complaint_service import (
    create_complaint, get_complaint_by_number, get_complaint_history,
    get_citizen_complaints, CATEGORIES, PRIORITIES, SHIRPUR_LANDMARKS
)
from services.department_service import get_all_departments, get_department_staff
from database.db import get_db

complaints_bp = Blueprint('complaints', __name__, url_prefix='/complaints')

@complaints_bp.route('/submit', methods=['GET', 'POST'])
@citizen_required
def submit():
    """Submit a new municipal complaint or service request for Shirpur."""
    citizen_user = get_user_by_id(session['user_id'])
    default_ward = citizen_user.get('ward', '') if citizen_user else ''

    if request.method == 'POST':
        title = request.form.get('title', '').strip()
        description = request.form.get('description', '').strip()
        category = request.form.get('category', '').strip()
        ward = request.form.get('ward', '').strip()
        location = request.form.get('location', '').strip()
        landmark = request.form.get('landmark', '').strip()
        priority = request.form.get('priority', 'Medium').strip()
        file = request.files.get('image')

        # Validation
        errors = []
        if not title or len(title) < 5:
            errors.append("Complaint title must be at least 5 characters long.")
        if not description or len(description) < 15:
            errors.append("Please provide a detailed description (at least 15 characters).")
        if not category or category not in CATEGORIES:
            errors.append("Please select a valid municipal category.")
        if not location or len(location) < 5:
            errors.append("Please specify an accurate location or street address in Shirpur.")
        if priority not in PRIORITIES:
            priority = "Medium"

        # Handle image upload if provided
        image_filename = None
        if file and file.filename != '':
            image_filename, upload_err = save_uploaded_image(file)
            if upload_err:
                errors.append(upload_err)

        if errors:
            for err in errors:
                flash(err, "danger")
            return render_template(
                'submit_complaint.html',
                categories=CATEGORIES,
                priorities=PRIORITIES,
                wards=SHIRPUR_WARDS,
                landmarks=SHIRPUR_LANDMARKS,
                title=title,
                description=description,
                category=category,
                ward=ward or default_ward,
                location=location,
                landmark=landmark,
                priority=priority
            )

        citizen_id = session['user_id']
        complaint, error = create_complaint(
            citizen_id=citizen_id,
            title=title,
            description=description,
            category=category,
            location=location,
            landmark=landmark,
            priority=priority,
            image_path=image_filename,
            ward=ward
        )

        if error:
            flash(error, "danger")
            return render_template(
                'submit_complaint.html',
                categories=CATEGORIES,
                priorities=PRIORITIES,
                wards=SHIRPUR_WARDS,
                landmarks=SHIRPUR_LANDMARKS,
                ward=default_ward
            )

        flash("Complaint submitted successfully! Shirpur Municipal Council authorities have been notified.", "success")
        return redirect(url_for('complaints.success', complaint_number=complaint['complaint_number']))

    return render_template(
        'submit_complaint.html',
        categories=CATEGORIES,
        priorities=PRIORITIES,
        wards=SHIRPUR_WARDS,
        landmarks=SHIRPUR_LANDMARKS,
        ward=default_ward
    )


@complaints_bp.route('/success/<complaint_number>')
@citizen_required
def success(complaint_number):
    """Submission confirmation page with tracking reference."""
    complaint = get_complaint_by_number(complaint_number)
    if not complaint:
        abort(404)
    if complaint['citizen_id'] != session['user_id']:
        abort(403)
    return render_template('complaint_success.html', complaint=complaint)

@complaints_bp.route('/my')
@citizen_required
def my_complaints():
    """Citizen's personalized complaints tracking and history list."""
    citizen_id = session['user_id']
    search = request.args.get('search', '').strip()
    status = request.args.get('status', 'all')
    category = request.args.get('category', 'all')
    sort_by = request.args.get('sort_by', 'created_at')
    sort_order = request.args.get('sort_order', 'desc')
    
    try:
        page = max(1, int(request.args.get('page', 1)))
    except ValueError:
        page = 1
        
    per_page = 8

    complaints, total_count = get_citizen_complaints(
        citizen_id=citizen_id,
        search=search,
        status=status,
        category=category,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        per_page=per_page
    )

    total_pages = max(1, (total_count + per_page - 1) // per_page)

    return render_template(
        'my_complaints.html',
        complaints=complaints,
        total_count=total_count,
        page=page,
        total_pages=total_pages,
        search=search,
        selected_status=status,
        selected_category=category,
        sort_by=sort_by,
        sort_order=sort_order,
        categories=CATEGORIES
    )

@complaints_bp.route('/<complaint_number>')
@login_required
def details(complaint_number):
    """Detailed view and progress tracking for a specific complaint."""
    complaint = get_complaint_by_number(complaint_number)
    if not complaint:
        flash(f"Complaint reference '{complaint_number}' was not found.", "warning")
        abort(404)

    # Authorization verification
    current_user_id = session['user_id']
    current_role = session.get('role')
    if not user_can_access_complaint(complaint, current_user_id, current_role):
        flash("You are not authorized to view this complaint.", "danger")
        abort(403)

    history = get_complaint_history(complaint['id'])
    
    # If admin is viewing, supply department list for fast assignment modal
    departments = []
    staff_members = []
    if current_role == 'admin':
        departments = get_all_departments(include_inactive=False)
        staff_members = get_department_staff(active_only=True)

    return render_template(
        'complaint_details.html',
        complaint=complaint,
        history=history,
        departments=departments,
        staff_members=staff_members,
        categories=CATEGORIES,
        priorities=PRIORITIES
    )

@complaints_bp.route('/uploads/<filename>')
@login_required
def view_upload(filename):
    """
    Secure file serving endpoint.
    Verifies that the requested image belongs to a complaint the user is authorized to view.
    """
    db = get_db()
    complaint = db.execute(
        "SELECT citizen_id, department_id FROM complaints WHERE image_path = ? OR resolution_image_path = ?",
        (filename, filename)
    ).fetchone()
    if not complaint:
        abort(404)

    current_user_id = session['user_id']
    current_role = session.get('role')
    if not user_can_access_complaint(dict(complaint), current_user_id, current_role):
        abort(403)

    upload_folder = current_app.config['UPLOAD_FOLDER']
    return send_from_directory(upload_folder, filename)
