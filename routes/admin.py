from flask import Blueprint, render_template, request, redirect, url_for, session, flash, abort, jsonify
from routes.utils import admin_required
from services.complaint_service import (
    get_admin_stats, get_all_complaints, update_complaint_status,
    assign_complaint, update_complaint_details, get_complaint_by_id,
    CATEGORIES, PRIORITIES, STATUSES
)
from services.department_service import get_all_departments, get_department_staff

admin_bp = Blueprint('admin', __name__, url_prefix='/admin')

@admin_bp.route('/dashboard')
@admin_required
def dashboard():
    """Municipal Administration Dashboard with KPIs, live charts, and full complaint resolution center."""
    stats = get_admin_stats()
    unresolved_complaints, _ = get_all_complaints(page=1, per_page=15, status='unresolved')
    resolved_complaints, _ = get_all_complaints(page=1, per_page=10, status='Resolved')
    recent_complaints, _ = get_all_complaints(page=1, per_page=8)
    departments = get_all_departments(include_inactive=False)
    staff_members = get_department_staff(active_only=True)

    return render_template(
        'admin_dashboard.html',
        stats=stats,
        unresolved_complaints=unresolved_complaints,
        resolved_complaints=resolved_complaints,
        recent_complaints=recent_complaints,
        departments=departments,
        staff_members=staff_members,
        categories=CATEGORIES,
        priorities=PRIORITIES,
        statuses=STATUSES
    )

@admin_bp.route('/complaints')
@admin_required
def complaints():
    """Comprehensive complaint management list for municipal staff."""
    search = request.args.get('search', '').strip()
    status = request.args.get('status', 'all')
    category = request.args.get('category', 'all')
    priority = request.args.get('priority', 'all')
    department_id = request.args.get('department_id', 'all')
    date_from = request.args.get('date_from', '').strip() or None
    date_to = request.args.get('date_to', '').strip() or None
    sort_by = request.args.get('sort_by', 'created_at')
    sort_order = request.args.get('sort_order', 'desc')

    try:
        page = max(1, int(request.args.get('page', 1)))
    except ValueError:
        page = 1
    per_page = 10

    complaint_list, total_count = get_all_complaints(
        search=search,
        status=status,
        category=category,
        priority=priority,
        department_id=department_id,
        date_from=date_from,
        date_to=date_to,
        sort_by=sort_by,
        sort_order=sort_order,
        page=page,
        per_page=per_page
    )

    total_pages = max(1, (total_count + per_page - 1) // per_page)
    departments = get_all_departments(include_inactive=False)
    staff_members = get_department_staff(active_only=True)

    return render_template(
        'admin_complaints.html',
        complaints=complaint_list,
        total_count=total_count,
        page=page,
        total_pages=total_pages,
        search=search,
        selected_status=status,
        selected_category=category,
        selected_priority=priority,
        selected_department=department_id,
        date_from=date_from or '',
        date_to=date_to or '',
        sort_by=sort_by,
        sort_order=sort_order,
        departments=departments,
        staff_members=staff_members,
        categories=CATEGORIES,
        priorities=PRIORITIES,
        statuses=STATUSES
    )

@admin_bp.route('/complaints/<int:complaint_id>/status', methods=['POST'])
@admin_required
def update_status(complaint_id):
    """Update complaint status and record audit log."""
    new_status = request.form.get('new_status', '').strip()
    remarks = request.form.get('remarks', '').strip()

    admin_id = session['user_id']
    ok, msg = update_complaint_status(complaint_id, admin_id, new_status, remarks)
    if ok:
        flash(msg, "success")
    else:
        flash(msg, "danger")

    return redirect(request.referrer or url_for('admin.complaints'))

@admin_bp.route('/complaints/<int:complaint_id>/assign', methods=['POST'])
@admin_required
def assign(complaint_id):
    """Assign or reassign complaint to department and optional officer."""
    department_id = request.form.get('department_id')
    staff_id = request.form.get('staff_id') or None
    remarks = request.form.get('remarks', '').strip()

    if not department_id:
        flash("Please select a department to assign.", "danger")
        return redirect(request.referrer or url_for('admin.complaints'))

    admin_id = session['user_id']
    ok, msg = assign_complaint(complaint_id, admin_id, int(department_id), int(staff_id) if staff_id else None, remarks)
    if ok:
        flash(msg, "success")
    else:
        flash(msg, "danger")

    return redirect(request.referrer or url_for('admin.complaints'))

@admin_bp.route('/complaints/<int:complaint_id>/details', methods=['POST'])
@admin_required
def update_details(complaint_id):
    """Update priority, category, and administrative remarks."""
    priority = request.form.get('priority')
    category = request.form.get('category')
    remarks = request.form.get('remarks', '').strip()

    admin_id = session['user_id']
    ok, msg = update_complaint_details(complaint_id, admin_id, priority, category, remarks)
    if ok:
        flash(msg, "success")
    else:
        flash(msg, "danger")

    return redirect(request.referrer or url_for('admin.complaints'))

@admin_bp.route('/api/stats')
@admin_required
def api_stats():
    """JSON endpoint for dynamic dashboard visualizations."""
    return jsonify(get_admin_stats())
