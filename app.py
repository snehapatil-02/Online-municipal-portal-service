import os
import datetime
from pathlib import Path
from flask import Flask, render_template, g, session, request
from config import Config
from database.db import close_db, get_db
from routes.utils import generate_csrf_token, validate_csrf
from services.auth_service import get_user_by_id
from services.notification_service import get_unread_notification_count
from services.complaint_service import CATEGORIES
from site_info import SITE

def create_app(config_class=Config):
    """Application factory for Smart City Connect."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Ensure required directories exist
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    if app.config['DATABASE_PATH'] != ':memory:':
        Path(app.config['DATABASE_PATH']).parent.mkdir(parents=True, exist_ok=True)

    # Database teardown
    app.teardown_appcontext(close_db)

    # Before request hooks
    @app.before_request
    def load_authenticated_user():
        # Validate CSRF on mutating requests
        validate_csrf()
        
        user_id = session.get('user_id')
        if user_id:
            g.user = get_user_by_id(user_id)
            if g.user and g.user['role'] == 'citizen':
                g.unread_notifs = get_unread_notification_count(user_id)
            else:
                g.unread_notifs = 0
        else:
            g.user = None
            g.unread_notifs = 0

    # Template Context Processors
    @app.context_processor
    def inject_utilities():
        return {
            'csrf_token': generate_csrf_token,
            'current_year': datetime.datetime.now().year,
            'current_user': g.user if hasattr(g, 'user') else None,
            'unread_notifications_count': g.unread_notifs if hasattr(g, 'unread_notifs') else 0,
            'all_categories': CATEGORIES
        }

    @app.context_processor
    def inject_site_info():
        return {"site": SITE}

    # Custom Jinja Template Filters
    @app.template_filter('datetime_format')
    def datetime_format(value, format="%b %d, %Y %I:%M %p"):
        if not value:
            return "N/A"
        if isinstance(value, str):
            try:
                # Handle standard SQLite timestamp format
                dt = datetime.datetime.fromisoformat(value.replace('Z', '+00:00'))
                return dt.strftime(format)
            except Exception:
                try:
                    dt = datetime.datetime.strptime(value.split('.')[0], "%Y-%m-%d %H:%M:%S")
                    return dt.strftime(format)
                except Exception:
                    return value
        if isinstance(value, datetime.datetime):
            return value.strftime(format)
        return str(value)

    @app.template_filter('status_class')
    def status_class(status):
        mapping = {
            'Submitted': 'status-submitted',
            'Assigned': 'status-assigned',
            'In Progress': 'status-in-progress',
            'Resolved': 'status-resolved'
        }
        return mapping.get(status, 'status-default')

    @app.template_filter('priority_class')
    def priority_class(priority):
        mapping = {
            'Low': 'priority-low',
            'Medium': 'priority-medium',
            'High': 'priority-high',
            'Urgent': 'priority-urgent'
        }
        return mapping.get(priority, 'priority-medium')

    # Register Blueprints
    from routes.auth import auth_bp
    from routes.citizen import citizen_bp
    from routes.complaints import complaints_bp
    from routes.admin import admin_bp
    from routes.departments import departments_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(citizen_bp)
    app.register_blueprint(complaints_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(departments_bp)

    # Public Landing and Informational Pages
    @app.route('/')
    def index():
        # Live municipal summary counts for landing page hero
        db = get_db()
        total_complaints = db.execute("SELECT COUNT(*) AS c FROM complaints").fetchone()['c']
        resolved_complaints = db.execute("SELECT COUNT(*) AS c FROM complaints WHERE status = 'Resolved'").fetchone()['c']
        active_departments = db.execute("SELECT COUNT(*) AS c FROM departments WHERE active = 1").fetchone()['c']

        stats = {
            'total': total_complaints,
            'resolved': resolved_complaints,
            'departments': active_departments
        }
        return render_template('index.html', stats=stats)

    @app.route('/about')
    def about():
        return render_template('about.html')

    @app.route('/services')
    def services():
        return render_template('services.html')

    @app.route('/how-it-works')
    def how_it_works():
        return render_template('how_it_works.html')

    @app.route('/contact')
    def contact():
        return render_template('contact.html')

    @app.route('/tenders')
    def tenders():
        return render_template('placeholder.html', title_mr='ई-निविदा व लिलाव प्रसिद्धी', title_en='E-Tenders & Auctions', category='निविदा कक्ष / Tenders Cell')

    @app.route('/notices')
    def notices():
        return render_template('placeholder.html', title_mr='जाहीर सूचना व परिपत्रके', title_en='Public Notices & Circulars', category='प्रशासकीय सूचना / Public Notices')

    @app.route('/recruitment')
    def recruitment():
        return render_template('placeholder.html', title_mr='भरती व सेवा भरती निकाल', title_en='Recruitment & Results', category='सामान्य प्रशासन विभाग / General Administration')

    # Error Handlers
    @app.errorhandler(400)
    def bad_request(error):
        return render_template('400.html', description=getattr(error, 'description', 'Bad Request')), 400

    @app.errorhandler(403)
    def forbidden(error):
        return render_template('403.html', description=getattr(error, 'description', 'Access Forbidden')), 403

    @app.errorhandler(404)
    def not_found(error):
        return render_template('404.html', description=getattr(error, 'description', 'Page Not Found')), 404

    @app.errorhandler(500)
    def internal_error(error):
        return render_template('500.html', description="An internal server error occurred."), 500

    return app

# Main entry point for local execution
app = create_app()

if __name__ == '__main__':
    # Auto-initialize and seed demonstration data if database file does not exist yet
    db_file = Path(app.config['DATABASE_PATH'])
    if app.config['DATABASE_PATH'] != ':memory:' and not db_file.exists():
        print(f"Database not found at {db_file}. Initializing schema and demonstration data...")
        from database.init_db import seed_database
        seed_database(app.config['DATABASE_PATH'])
        print("Initialization complete!")

    port = int(os.environ.get('PORT', 5000))
    debug_mode = os.environ.get('FLASK_DEBUG', '0') == '1'
    app.run(host='127.0.0.1', port=port, debug=debug_mode)
