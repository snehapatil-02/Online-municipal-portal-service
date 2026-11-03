from flask import Blueprint, render_template, request, redirect, url_for, flash, abort
from routes.utils import admin_required
from services.department_service import (
    get_all_departments, get_department_by_id, create_department,
    update_department, toggle_department_status, get_department_staff,
    create_staff_member
)

departments_bp = Blueprint('departments', __name__, url_prefix='/admin/departments')

@departments_bp.route('/', methods=['GET'])
@admin_required
def manage():
    """Department and staff management administration view."""
    departments = get_all_departments(include_inactive=True)
    staff_members = get_department_staff(active_only=False)
    return render_template('manage_departments.html', departments=departments, staff_members=staff_members)

@departments_bp.route('/add', methods=['POST'])
@admin_required
def add():
    """Add a new municipal department."""
    name = request.form.get('name', '').strip()
    description = request.form.get('description', '').strip()

    dept_id, err = create_department(name, description)
    if err:
        flash(err, "danger")
    else:
        flash(f"Department '{name}' created successfully.", "success")

    return redirect(url_for('departments.manage'))

@departments_bp.route('/<int:dept_id>/edit', methods=['POST'])
@admin_required
def edit(dept_id):
    """Update department information."""
    name = request.form.get('name', '').strip()
    description = request.form.get('description', '').strip()
    active = request.form.get('active') == '1'

    ok, msg = update_department(dept_id, name, description, active)
    if ok:
        flash(msg, "success")
    else:
        flash(msg, "danger")

    return redirect(url_for('departments.manage'))

@departments_bp.route('/<int:dept_id>/toggle', methods=['POST'])
@admin_required
def toggle(dept_id):
    """Toggle department active status safely without breaking existing records."""
    ok, msg = toggle_department_status(dept_id)
    if ok:
        flash(msg, "info")
    else:
        flash(msg, "danger")

    return redirect(url_for('departments.manage'))

@departments_bp.route('/staff/add', methods=['POST'])
@admin_required
def add_staff():
    """Add a new staff member to a department."""
    full_name = request.form.get('full_name', '').strip()
    email = request.form.get('email', '').strip()
    phone = request.form.get('phone', '').strip()
    dept_id = request.form.get('department_id')

    if not dept_id:
        flash("Please choose a valid department.", "danger")
        return redirect(url_for('departments.manage'))

    staff_id, err = create_staff_member(full_name, email, phone, int(dept_id))
    if err:
        flash(err, "danger")
    else:
        flash(f"Staff member '{full_name}' added successfully.", "success")

    return redirect(url_for('departments.manage'))
