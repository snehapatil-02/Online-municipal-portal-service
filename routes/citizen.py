from flask import Blueprint, render_template, request, redirect, url_for, session, flash, abort
from routes.utils import citizen_required
from services.complaint_service import get_citizen_stats, get_citizen_complaints
from services.notification_service import (
    get_user_notifications, get_unread_notification_count,
    mark_notification_as_read, mark_all_notifications_as_read
)

citizen_bp = Blueprint('citizen', __name__, url_prefix='/citizen')

@citizen_bp.route('/dashboard')
@citizen_required
def dashboard():
    """Citizen dashboard showing actual statistics, recent complaints, and notification feed."""
    citizen_id = session['user_id']
    stats = get_citizen_stats(citizen_id)
    
    # Recent complaints (latest 5)
    recent_complaints, _ = get_citizen_complaints(citizen_id=citizen_id, page=1, per_page=5)
    
    # Recent notifications
    notifications = get_user_notifications(user_id=citizen_id, limit=5)
    unread_count = get_unread_notification_count(citizen_id)

    return render_template(
        'citizen_dashboard.html',
        stats=stats,
        recent_complaints=recent_complaints,
        notifications=notifications,
        unread_count=unread_count
    )

@citizen_bp.route('/notifications')
@citizen_required
def notifications():
    """Citizen notification center."""
    citizen_id = session['user_id']
    all_notifs = get_user_notifications(user_id=citizen_id, limit=50)
    unread_count = get_unread_notification_count(citizen_id)

    return render_template('notifications.html', notifications=all_notifs, unread_count=unread_count)

@citizen_bp.route('/notifications/<int:notif_id>/read', methods=['POST'])
@citizen_required
def read_notification(notif_id):
    """Mark a single notification as read."""
    citizen_id = session['user_id']
    mark_notification_as_read(notif_id, citizen_id)
    return redirect(request.referrer or url_for('citizen.notifications'))

@citizen_bp.route('/notifications/read-all', methods=['POST'])
@citizen_required
def read_all_notifications():
    """Mark all notifications for the citizen as read."""
    citizen_id = session['user_id']
    mark_all_notifications_as_read(citizen_id)
    flash("All notifications marked as read.", "info")
    return redirect(url_for('citizen.notifications'))
