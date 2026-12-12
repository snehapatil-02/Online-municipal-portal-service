import os
from pathlib import Path

# Base directory of the application
BASE_DIR = Path(__file__).resolve().parent
IS_VERCEL = bool(os.environ.get('VERCEL'))


class Config:
    """Base application configuration."""
    SECRET_KEY = os.environ.get('SECRET_KEY', 'svn-dev-secret-key-32-chars-safe-default-2026')
    
    # In production, enforce that a custom secure SECRET_KEY is set
    if os.environ.get('FLASK_ENV') == 'production':
        if not os.environ.get('SECRET_KEY') or os.environ.get('SECRET_KEY') in (
            'svn-dev-secret-key-32-chars-safe-default-2026',
            'svn-dev-secret-key-change-in-production-2026-secure'
        ):
            raise RuntimeError("CRITICAL: A secure, unique SECRET_KEY must be configured when FLASK_ENV is production.")
    
    if IS_VERCEL:
        # Vercel serverless environment only permits writes under /tmp
        INSTANCE_DIR = '/tmp'
        _env_db = os.environ.get('DATABASE_PATH', '')
        DATABASE_PATH = _env_db if (_env_db == ':memory:' or _env_db.startswith('/tmp/')) else '/tmp/portal.db'
        _env_upload = os.environ.get('UPLOAD_FOLDER', '')
        UPLOAD_FOLDER = _env_upload if _env_upload.startswith('/tmp/') else '/tmp/uploads'
        os.makedirs(UPLOAD_FOLDER, exist_ok=True)
    else:
        # Instance directory for database
        INSTANCE_DIR = BASE_DIR / 'instance'
        INSTANCE_DIR.mkdir(parents=True, exist_ok=True)
        
        # Database path
        DATABASE_PATH = os.environ.get('DATABASE_PATH', str(INSTANCE_DIR / 'shirpur_portal.db'))
        
        # File upload settings
        _env_upload = os.environ.get('UPLOAD_FOLDER', 'uploads')
        UPLOAD_FOLDER = Path(_env_upload) if Path(_env_upload).is_absolute() else (BASE_DIR / _env_upload)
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
