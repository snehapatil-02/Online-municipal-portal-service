import os
from pathlib import Path

# Base directory of the application
BASE_DIR = Path(__file__).resolve().parent

class Config:
    """Base application configuration."""
    SECRET_KEY = os.environ.get('SECRET_KEY', 'scc-dev-secret-key-32-chars-safe-default-2026')
    
    # In production, enforce that a custom secure SECRET_KEY is set
    if os.environ.get('FLASK_ENV') == 'production':
        if not os.environ.get('SECRET_KEY') or os.environ.get('SECRET_KEY') in (
            'scc-dev-secret-key-32-chars-safe-default-2026',
            'scc-dev-secret-key-change-in-production-2026-secure'
        ):
            raise RuntimeError("CRITICAL: A secure, unique SECRET_KEY must be configured when FLASK_ENV is production.")
    
    # Instance directory for database
    INSTANCE_DIR = BASE_DIR / 'instance'
    INSTANCE_DIR.mkdir(parents=True, exist_ok=True)
    
    # Database path
    DATABASE_PATH = os.environ.get('DATABASE_PATH', str(INSTANCE_DIR / 'shirpur_portal.db'))
    
    # File upload settings
    UPLOAD_FOLDER = BASE_DIR / os.environ.get('UPLOAD_FOLDER', 'uploads')
    UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}
    MAX_CONTENT_LENGTH = int(os.environ.get('MAX_CONTENT_LENGTH', 5 * 1024 * 1024))  # 5 MB
    
    # Session configuration
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'
    PERMANENT_SESSION_LIFETIME = 86400  # 24 hours

class TestConfig(Config):
    """Configuration for testing."""
    TESTING = True
    DATABASE_PATH = ':memory:'
    SECRET_KEY = 'test-secret-key'
    WTF_CSRF_ENABLED = False
