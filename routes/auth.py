from flask import Blueprint, render_template, request, redirect, url_for, session, flash, g
from services.auth_service import (
    register_citizen, authenticate_user, get_user_by_id, update_user_profile,
    get_department_demo_accounts, SHIRPUR_WARDS
)
from database.db import SHARED_DEPT_DEMO_PASSWORD
from routes.utils import login_required

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    """Citizen registration route for Shirpur Warwade citizens."""
    if 'user_id' in session:
        if session.get('role') == 'admin':
            return redirect(url_for('admin.dashboard'))
        if session.get('role') == 'department':
            return redirect(url_for('department.dashboard'))
        return redirect(url_for('citizen.dashboard'))

    if request.method == 'POST':
        full_name = request.form.get('full_name', '').strip()
        email = request.form.get('email', '').strip()
        mobile = request.form.get('mobile', '').strip()
        ward = request.form.get('ward', '').strip()
        address = request.form.get('address', '').strip()
        pincode = request.form.get('pincode', '425405').strip()
        password = request.form.get('password', '')
        confirm_password = request.form.get('confirm_password', '')

        if password != confirm_password:
            flash("Passwords do not match. Please verify and re-enter.", "danger")
            return render_template(
                'register.html',
                wards=SHIRPUR_WARDS,
                full_name=full_name,
                email=email,
                mobile=mobile,
                ward=ward,
                address=address,
                pincode=pincode
            )

        user_id, error = register_citizen(
            full_name=full_name,
            email=email,
            mobile=mobile,
            password=password,
            address=address,
            ward=ward,
            pincode=pincode
        )
        if error:
            flash(error, "danger")
            return render_template(
                'register.html',
                wards=SHIRPUR_WARDS,
                full_name=full_name,
                email=email,
                mobile=mobile,
                ward=ward,
                address=address,
                pincode=pincode
            )

        flash("Registration successful! Welcome to Shirpur Warwade Municipal Portal. Please sign in with your email and password.", "success")
        return redirect(url_for('auth.login'))

    return render_template('register.html', wards=SHIRPUR_WARDS)

@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    """Citizen portal login route."""
    if 'user_id' in session:
        if session.get('role') == 'admin':
            return redirect(url_for('admin.dashboard'))
        if session.get('role') == 'department':
            return redirect(url_for('department.dashboard'))
        return redirect(url_for('citizen.dashboard'))

    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        next_url = request.args.get('next')

        user, error = authenticate_user(email, password, expected_role='citizen')
        if error:
            # Also check if it's an admin trying to login via citizen page
            admin_check, _ = authenticate_user(email, password, expected_role='admin')
            if admin_check:
                session.clear()
                session['user_id'] = admin_check['id']
                session['full_name'] = admin_check['full_name']
                session['email'] = admin_check['email']
                session['role'] = admin_check['role']
                flash(f"Welcome to Shirpur Warwade Municipal Administration Portal, {admin_check['full_name']}.", "info")
                return redirect(url_for('admin.dashboard'))
            flash(error, "danger")
            return render_template('login.html', email=email)

        session.clear()
        session['user_id'] = user['id']
        session['full_name'] = user['full_name']
        session['email'] = user['email']
        session['role'] = user['role']
        flash(f"Welcome back, {user['full_name']}!", "success")

        if next_url and next_url.startswith('/'):
            return redirect(next_url)
        return redirect(url_for('citizen.dashboard'))

    return render_template('login.html')

@auth_bp.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    """Municipal Administrator login portal."""
    if 'user_id' in session and session.get('role') == 'admin':
        return redirect(url_for('admin.dashboard'))

    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')

        user, error = authenticate_user(email, password, expected_role='admin')
        if error:
            flash(error, "danger")
            return render_template('admin_login.html', email=email)

        session.clear()
        session['user_id'] = user['id']
        session['full_name'] = user['full_name']
        session['email'] = user['email']
        session['role'] = user['role']
        flash(f"Administrator authenticated successfully. Welcome, {user['full_name']}.", "success")
        return redirect(url_for('admin.dashboard'))

    return render_template('admin_login.html')

@auth_bp.route('/department/login', methods=['GET', 'POST'])
def department_login():
    """Department Officer login portal."""
    if 'user_id' in session and session.get('role') == 'department':
        return redirect(url_for('department.dashboard'))

    demo_accounts = get_department_demo_accounts()

    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        next_url = request.args.get('next')

        user, error = authenticate_user(email, password, expected_role='department')
        if error:
            flash(error, "danger")
            return render_template(
                'department_login.html',
                email=email,
                demo_accounts=demo_accounts,
                shared_password=SHARED_DEPT_DEMO_PASSWORD
            )

        session.clear()
        session['user_id'] = user['id']
        session['full_name'] = user['full_name']
        session['email'] = user['email']
        session['role'] = user['role']
        session['department_id'] = user.get('department_id')
        session['department_name'] = user.get('department_name', '')
        flash(f"Department Officer authenticated ({user.get('department_name', 'Department')}). Welcome, {user['full_name']}.", "success")
        if next_url and next_url.startswith('/'):
            return redirect(next_url)
        return redirect(url_for('department.dashboard'))

    return render_template(
        'department_login.html',
        demo_accounts=demo_accounts,
        shared_password=SHARED_DEPT_DEMO_PASSWORD
    )

@auth_bp.route('/logout')
def logout():
    """Invalidate session and sign out user."""
    session.clear()
    flash("You have been signed out successfully.", "info")
    return redirect(url_for('index'))

@auth_bp.route('/profile', methods=['GET', 'POST'])
@login_required
def profile():
    """Citizen or Administrator profile view and update."""
    user = get_user_by_id(session['user_id'])
    if not user:
        session.clear()
        return redirect(url_for('auth.login'))

    if request.method == 'POST':
        full_name = request.form.get('full_name', '').strip()
        mobile = request.form.get('mobile', '').strip()
        ward = request.form.get('ward', '').strip()
        address = request.form.get('address', '').strip()
        pincode = request.form.get('pincode', '425405').strip()

        ok, msg = update_user_profile(user['id'], full_name, mobile, address, ward, pincode)
        if ok:
            session['full_name'] = full_name
            flash(msg, "success")
            return redirect(url_for('auth.profile'))
        else:
            flash(msg, "danger")

    return render_template('profile.html', user=user, wards=SHIRPUR_WARDS)

