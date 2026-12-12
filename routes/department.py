from flask import Blueprint, render_template, request, redirect, url_for, session, flash, abort
from routes.utils import department_required, save_uploaded_image
from services.auth_service import get_user_by_id
from services.complaint_service import (
    get_department_complaints,
    get_department_stats,
    get_complaint_by_id,
    update_complaint_by_department,
)

department_bp = Blueprint('department', __name__, url_prefix='/department')


@department_bp.route('/dashboard')
@department_required
def dashboard():
    """Department Officer Dashboard showing ONLY complaints assigned to the officer's department."""
    officer = get_user_by_id(session['user_id'])
    if not officer or not officer.get('department_id'):
        flash("Your account is not linked to a municipal department.", "danger")
        abort(403)

    dept_id = officer['department_id']
    status_filter = request.args.get('status', 'all').strip()
    search = request.args.get('search', '').strip()

    stats = get_department_stats(dept_id)
    complaints = get_department_complaints(dept_id, status=status_filter, search=search)

    return render_template(
        'department_dashboard.html',
        officer=officer,
        stats=stats,
        complaints=complaints,
        selected_status=status_filter,
        search=search,
    )


@department_bp.route('/complaint/<int:complaint_id>/update', methods=['POST'])
@department_required
def update_complaint(complaint_id):
    """Allow a Department Officer to update status, field remarks, and optional resolution photo."""
    officer = get_user_by_id(session['user_id'])
    if not officer or not officer.get('department_id'):
        flash("Your account is not linked to a municipal department.", "danger")
        abort(403)

    complaint = get_complaint_by_id(complaint_id)
    if not complaint:
        abort(404)
    if complaint.get('department_id') != officer['department_id']:
        flash("Access forbidden: This complaint belongs to a different department.", "danger")
        abort(403)

    new_status = request.form.get('new_status', '').strip()
    remarks = request.form.get('remarks', '').strip()
    file = request.files.get('resolution_image')

    resolution_image_path = None
    if file and file.filename != '':
        resolution_image_path, upload_err = save_uploaded_image(file)
        if upload_err:
            flash(upload_err, "danger")
            return redirect(request.referrer or url_for('department.dashboard'))

    ok, msg = update_complaint_by_department(
        complaint_id=complaint_id,
        officer_id=officer['id'],
        department_id=officer['department_id'],
        new_status=new_status,
        remarks=remarks,
        resolution_image_path=resolution_image_path,
    )
    if ok:
        flash(msg, "success")
    else:
        flash(msg, "danger")

    return redirect(request.referrer or url_for('department.dashboard'))
