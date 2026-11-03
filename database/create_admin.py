"""Create or update the admin account from environment config.
Usage: python database/create_admin.py
Reads ADMIN_EMAIL from .env. Asks for password interactively (min 10 chars).
"""
import sys
import os
import getpass
from pathlib import Path

# Add parent dir to path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from dotenv import load_dotenv
load_dotenv()

def create_admin():
    admin_email = os.environ.get('ADMIN_EMAIL')
    if not admin_email:
        print("ERROR: ADMIN_EMAIL not set in .env")
        sys.exit(1)
    
    while True:
        password = getpass.getpass(f"Enter password for {admin_email} (min 10 chars): ")
        if len(password) < 10:
            print("Password must be at least 10 characters.")
            continue
        confirm = getpass.getpass("Confirm password: ")
        if password != confirm:
            print("Passwords do not match.")
            continue
        break
    
    from config import Config
    from database.db import get_db_connection
    from werkzeug.security import generate_password_hash
    
    db_path = os.environ.get('DATABASE_PATH', Config.DATABASE_PATH)
    conn = get_db_connection(db_path)
    
    hashed = generate_password_hash(password)
    existing = conn.execute("SELECT id FROM users WHERE email = ?", (admin_email,)).fetchone()
    if existing:
        conn.execute("UPDATE users SET password_hash = ?, role = 'admin' WHERE email = ?", (hashed, admin_email))
        print(f"Admin account updated for {admin_email}")
    else:
        conn.execute(
            "INSERT INTO users (full_name, email, mobile, password_hash, role) VALUES (?, ?, ?, ?, 'admin')",
            ("Administrator", admin_email, "+91 00000 00000", hashed)
        )
        print(f"Admin account created for {admin_email}")
    conn.commit()
    conn.close()

if __name__ == '__main__':
    create_admin()

