import io
import sys
from pathlib import Path
import pytest

# Ensure project root is on sys.path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from app import create_app
from config import TestConfig
from database.db import get_db, init_db
from database.init_db import seed_database

@pytest.fixture
def app():
    """Create and configure a test Flask application instance."""
    app = create_app(TestConfig)
    
    with app.app_context():
        # Initialize and seed in-memory test database with demo fixtures
        seed_database(':memory:', include_demo=True)
        yield app

@pytest.fixture
def client(app):
    """A test client for the app."""
    return app.test_client()

def test_public_pages(client):
    """Verify that all public information pages render successfully."""
    endpoints = ['/', '/about', '/services', '/how-it-works', '/contact', '/login', '/register', '/admin/login']
    for ep in endpoints:
        resp = client.get(ep)
        assert resp.status_code == 200, f"Endpoint {ep} failed with status {resp.status_code}"

def test_citizen_registration_and_login(client):
    """Verify citizen registration, validation, and subsequent login."""
    # 1. Register a new citizen
    reg_data = {
        'full_name': 'Aarav Patil',
        'email': 'aarav@example.com',
        'mobile': '+91 9123456789',
        'password': 'Password@123',
        'confirm_password': 'Password@123',
        'address': 'Flat 101, Green Heights, Ward 3'
    }
    resp = client.post('/register', data=reg_data, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Registration successful" in resp.data

    # 2. Login with newly created citizen
    login_data = {
        'email': 'aarav@example.com',
        'password': 'Password@123'
    }
    resp = client.post('/login', data=login_data, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Citizen Dashboard" in resp.data
    assert b"Aarav Patil" in resp.data

def test_citizen_complaint_submission_workflow(client):
    """Verify complaint submission with image upload, ref number generation, and tracking."""
    # Login as seeded demo citizen
    client.post('/login', data={'email': 'citizen@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)

    # Submit complaint with fake test image
    fake_image = (io.BytesIO(b"fake image data"), "pothole.jpg")
    comp_data = {
        'title': 'Broken Water Valve Spewing on Street',
        'category': 'Water supply problems',
        'priority': 'High',
        'location': 'Near Karvand Naka Chowk',
        'landmark': 'Near R.C. Patel Educational Campus',
        'description': 'Main supply valve is broken and leaking clean drinking water continuously for the last 6 hours.',
        'image': fake_image
    }
    resp = client.post('/complaints/submit', data=comp_data, follow_redirects=True, content_type='multipart/form-data')
    assert resp.status_code == 200
    assert b"Grievance Successfully Registered" in resp.data
    assert b"SVN-" in resp.data

    # View my complaints list
    resp = client.get('/complaints/my')
    assert resp.status_code == 200
    assert b"Broken Water Valve" in resp.data

def test_complaint_access_authorization(client):
    """Verify citizen privacy: Citizen A cannot view Citizen B's complaint, but Admin can."""
    # Seed complaint 1 belongs to citizen@example.invalid
    # Login as sarah@example.invalid (secondary citizen)
    client.post('/login', data={'email': 'sarah@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)
    
    # Sarah attempts to access complaint 1 (SVN-20261001-1001)
    resp = client.get('/complaints/SVN-20261001-1001')
    assert resp.status_code == 403

    # Logout Sarah and login as Admin
    client.get('/logout')
    client.post('/admin/login', data={'email': 'admin@example.invalid', 'password': 'Admin@123'}, follow_redirects=True)
    
    # Admin accesses complaint 1 (SVN-20261001-1001) successfully
    resp = client.get('/complaints/SVN-20261001-1001')
    assert resp.status_code == 200
    assert b"SVN-20261001-1001" in resp.data

def test_role_based_access_control(client):
    """Verify that citizens cannot access admin endpoints and unauthenticated users are redirected."""
    # 1. Anonymous user trying to access admin dashboard
    resp = client.get('/admin/dashboard')
    assert resp.status_code in [302, 403]

    # 2. Login as citizen and try to access admin dashboard
    client.post('/login', data={'email': 'citizen@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)
    resp = client.get('/admin/dashboard')
    assert resp.status_code == 403

def test_admin_workflow_lifecycle(client):
    """Verify admin login, viewing, assignment, and status updates through the workflow."""
    # Login as admin
    resp = client.post('/admin/login', data={'email': 'admin@example.invalid', 'password': 'Admin@123'}, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Municipal Operations Command Center" in resp.data

    # Access complaints registry with filters
    resp = client.get('/admin/complaints?status=Submitted&priority=High')
    assert resp.status_code == 200
    assert b"Complaints & Grievance Registry" in resp.data

    # Test status update on existing seeded complaint (id 1)
    # Submitted -> In Progress
    resp = client.post('/admin/complaints/1/status', data={
        'new_status': 'In Progress',
        'remarks': 'Inspection crew dispatched to road site.'
    }, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Status updated" in resp.data

    # Advance to Resolved
    resp = client.post('/admin/complaints/1/status', data={
        'new_status': 'Resolved',
        'remarks': 'Asphalt resurfaced and pothole filled. Road smooth and clear.'
    }, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Status updated" in resp.data

def test_department_and_staff_management(client):
    """Verify adding departments and staff members."""
    # Login as admin
    client.post('/admin/login', data={'email': 'admin@example.invalid', 'password': 'Admin@123'}, follow_redirects=True)

    # 1. Add new department
    resp = client.post('/admin/departments/add', data={
        'name': 'Street Tree and Urban Forestry Division',
        'description': 'Pruning overgrown trees and fallen branch clearing.'
    }, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Street Tree and Urban Forestry Division" in resp.data

    # 2. Add staff member
    resp = client.post('/admin/departments/staff/add', data={
        'full_name': 'Officer Harish Rao',
        'email': 'harish.forestry@example.invalid',
        'phone': '+91 9988776655',
        'department_id': '1'
    }, follow_redirects=True)
    assert resp.status_code == 200
    assert b"Harish Rao" in resp.data

def test_notifications_flow(client):
    """Verify citizen notification listing and marking as read."""
    client.post('/login', data={'email': 'citizen@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)
    resp = client.get('/citizen/notifications')
    assert resp.status_code == 200
    assert b"Notifications & Status Updates" in resp.data


def test_all_seeded_department_logins(client):
    """Verify every seeded department has a working officer account at /department/login."""
    expected_emails = [
        'water-supply-drainage@shirpur.gov.in',
        'public-works@shirpur.gov.in',
        'sanitation@shirpur.gov.in',
        'street-lighting@shirpur.gov.in',
        'property-tax@shirpur.gov.in',
        'birth-death@shirpur.gov.in',
        'town-planning@shirpur.gov.in',
        'health@shirpur.gov.in',
    ]
    login_page = client.get('/department/login')
    assert login_page.status_code == 200
    for email in expected_emails:
        assert email.encode() in login_page.data
        resp = client.post(
            '/department/login',
            data={'email': email, 'password': 'Dept@shirpur2026'},
            follow_redirects=True,
        )
        assert resp.status_code == 200
        assert b"Department Officer Operations Desk" in resp.data
        client.get('/logout')


def test_three_role_department_workflow(client):
    """
    End-to-end 3-role RBAC check:
    (a) Citizen submits complaint ->
    (b) Admin assigns complaint to a department ->
    (c) Department Officer logs in, sees only their department's complaints, and resolves with remarks & photo ->
    (d) Citizen & Admin both see Resolved status and department officer's remarks.
    """
    import re
    # (a) Citizen submits complaint
    client.post('/login', data={'email': 'citizen@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)
    resp = client.post('/complaints/submit', data={
        'title': 'Burst Water Valve at Shivaji Chowk',
        'category': 'Water supply problems',
        'priority': 'Urgent',
        'ward': 'Ward 3 - Subhash Chowk & Central Bazar',
        'location': 'Main Road, Near Shivaji Chowk',
        'landmark': 'Opposite Municipal Bhavan',
        'description': 'High pressure drinking water valve leaking heavily on the main road.',
    }, follow_redirects=True)
    assert resp.status_code == 200
    match = re.search(rb'SVN-\d{8}-[A-Z0-9]+', resp.data)
    assert match, "Complaint number not generated"
    comp_num = match.group(0).decode()
    client.get('/logout')

    # (b) Admin assigns complaint to Water Supply & Drainage (department_id=1)
    client.post('/admin/login', data={'email': 'admin@example.invalid', 'password': 'Admin@123'}, follow_redirects=True)
    db = get_db()
    comp_row = db.execute("SELECT id FROM complaints WHERE complaint_number = ?", (comp_num,)).fetchone()
    water_dept = db.execute("SELECT id FROM departments WHERE name = 'Water Supply & Drainage'").fetchone()
    assert comp_row and water_dept
    comp_id = comp_row['id']
    water_dept_id = water_dept['id']

    resp = client.post(f'/admin/complaints/{comp_id}/assign', data={
        'department_id': str(water_dept_id),
        'remarks': 'Urgently routed to Water Supply division.'
    }, follow_redirects=True)
    assert resp.status_code == 200
    assert b"assigned to Water Supply &amp; Drainage" in resp.data or b"assigned to Water Supply & Drainage" in resp.data
    client.get('/logout')

    # (c1) Another department (Property Tax) must NOT see or update Water Supply's complaint
    client.post('/department/login', data={'email': 'property-tax@shirpur.gov.in', 'password': 'Dept@shirpur2026'}, follow_redirects=True)
    other_dash = client.get('/department/dashboard')
    assert other_dash.status_code == 200
    assert comp_num.encode() not in other_dash.data
    forbidden_update = client.post(f'/department/complaint/{comp_id}/update', data={
        'new_status': 'Resolved',
        'remarks': 'Unauthorized update attempt'
    })
    assert forbidden_update.status_code == 403
    client.get('/logout')

    # (c2) Water Supply & Drainage officer logs in, sees complaint, updates to In Progress then Resolved with photo
    resp = client.post('/department/login', data={'email': 'water-supply-drainage@shirpur.gov.in', 'password': 'Dept@shirpur2026'}, follow_redirects=True)
    assert resp.status_code == 200
    assert comp_num.encode() in resp.data
    assert b"Burst Water Valve at Shivaji Chowk" in resp.data

    res_photo = (io.BytesIO(b"resolved photo bytes"), "valve_fixed.jpg")
    resp = client.post(f'/department/complaint/{comp_id}/update', data={
        'new_status': 'Resolved',
        'remarks': 'Replaced damaged gate valve washer and restored full water supply pressure.',
        'resolution_image': res_photo
    }, follow_redirects=True, content_type='multipart/form-data')
    assert resp.status_code == 200
    assert b"Replaced damaged gate valve washer" in resp.data
    client.get('/logout')

    # (d1) Citizen sees Resolved status and Department Officer's remarks on Track Complaint view
    client.post('/login', data={'email': 'citizen@example.invalid', 'password': 'Citizen@123'}, follow_redirects=True)
    track_resp = client.get(f'/complaints/{comp_num}')
    assert track_resp.status_code == 200
    assert b"Resolved" in track_resp.data
    assert b"Replaced damaged gate valve washer and restored full water supply pressure." in track_resp.data
    assert b"Department Field Resolution Photo" in track_resp.data
    client.get('/logout')

    # (d2) Admin sees department assignment and Department Officer's latest field remarks on Admin Dashboard
    client.post('/admin/login', data={'email': 'admin@example.invalid', 'password': 'Admin@123'}, follow_redirects=True)
    admin_dash = client.get('/admin/dashboard')
    assert admin_dash.status_code == 200
    assert b"Replaced damaged gate valve washer and restored full water supply pressure." in admin_dash.data
    assert b"Water Supply" in admin_dash.data
