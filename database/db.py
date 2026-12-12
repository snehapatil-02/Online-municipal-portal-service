import sqlite3
import os
from pathlib import Path
from flask import g, current_app

def get_db_path():
    """Retrieve configured database path from app config or default."""
    try:
        path = current_app.config['DATABASE_PATH']
    except RuntimeError:
        from config import Config
        path = Config.DATABASE_PATH

    if os.environ.get('VERCEL') and path != ':memory:' and not str(path).startswith('/tmp/'):
        return '/tmp/portal.db'
    return path

def get_db(db_path=None):
    """
    Get a database connection.
    In Flask requests, reuses g.db. Outside Flask requests, returns a new connection.
    Enforces foreign keys and returns rows as sqlite3.Row dictionaries.
    """
    path = db_path or get_db_path()
    if os.environ.get('VERCEL') and path != ':memory:' and not str(path).startswith('/tmp/'):
        path = '/tmp/portal.db'
    if path != ':memory:':
        Path(path).parent.mkdir(parents=True, exist_ok=True)
    
    # Check if inside Flask request context
    has_app_context = False
    try:
        _ = current_app.name
        has_app_context = True
    except RuntimeError:
        has_app_context = False

    if has_app_context:
        if 'db' not in g:
            conn = sqlite3.connect(path)
            conn.row_factory = sqlite3.Row
            conn.execute("PRAGMA foreign_keys = ON;")
            g.db = conn
        return g.db
    else:
        conn = sqlite3.connect(path)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON;")
        return conn

# Alias for compatibility with scripts and tools
get_db_connection = get_db

def close_db(e=None):
    """Close the database connection at the end of the request."""
    db = g.pop('db', None)
    if db is not None:
        db.close()

def init_db(db_path=None):
    """Execute schema.sql to initialize database tables and apply required migrations."""
    path = db_path or get_db_path()
    
    # Ensure directory exists for file-based database
    if path != ':memory:':
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        
    conn = get_db(path)
    cursor = conn.cursor()

    # Apply column migrations before running schema.sql (so indexes on new columns succeed)
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='users'")
    if cursor.fetchone():
        cursor.execute("PRAGMA table_info(users)")
        user_cols = [row['name'] for row in cursor.fetchall()]
        if 'ward' not in user_cols:
            cursor.execute("ALTER TABLE users ADD COLUMN ward TEXT")
        if 'pincode' not in user_cols:
            cursor.execute("ALTER TABLE users ADD COLUMN pincode TEXT DEFAULT '425405'")

    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='complaints'")
    if cursor.fetchone():
        cursor.execute("PRAGMA table_info(complaints)")
        complaint_cols = [row['name'] for row in cursor.fetchall()]
        if 'ward' not in complaint_cols:
            cursor.execute("ALTER TABLE complaints ADD COLUMN ward TEXT")
    conn.commit()

    schema_file = Path(__file__).resolve().parent / 'schema.sql'
    with open(schema_file, 'r', encoding='utf-8') as f:
        conn.executescript(f.read())

    conn.commit()
    return conn


