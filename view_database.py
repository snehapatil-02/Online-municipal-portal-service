"""
Shirpur-Varwade Municipal Council Database Viewer & Query Tool
Run this in VS Code terminal:
    python view_database.py
"""

import sqlite3
import sys
from pathlib import Path

# Fix Windows console UTF-8 Devanagari encoding
try:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
except Exception:
    pass

DB_FILE = Path(__file__).resolve().parent / "instance" / "shirpur_portal.db"

def print_table(cursor, title):
    rows = cursor.fetchall()
    if not rows:
        print(f"\n[ {title} ]: No records found.")
        return

    cols = [desc[0] for desc in cursor.description]
    # Calculate column widths
    col_widths = [len(c) for c in cols]
    str_rows = []
    for r in rows:
        row_str = [str(val) if val is not None else "NULL" for val in r]
        str_rows.append(row_str)
        for i, val in enumerate(row_str):
            col_widths[i] = max(col_widths[i], len(val))

    print(f"\n=== {title} (Total: {len(rows)}) ===")
    header_line = " | ".join(cols[i].ljust(col_widths[i]) for i in range(len(cols)))
    sep_line = "-+-".join("-" * col_widths[i] for i in range(len(cols)))
    print(header_line)
    print(sep_line)
    for r in str_rows:
        print(" | ".join(r[i].ljust(col_widths[i]) for i in range(len(r))))

def main():
    if not DB_FILE.exists():
        print(f"Error: Database file not found at {DB_FILE}")
        return

    conn = sqlite3.connect(DB_FILE)
    cur = conn.cursor()

    if len(sys.argv) > 1:
        query = " ".join(sys.argv[1:])
        print(f"Executing: {query}")
        try:
            cur.execute(query)
            if query.strip().upper().startswith("SELECT"):
                print_table(cur, "Query Result")
            else:
                conn.commit()
                print("Query executed successfully.")
        except Exception as e:
            print("Error executing query:", e)
        conn.close()
        return

    # Default view: show users, staff, and complaints summary
    cur.execute("SELECT id, full_name, email, mobile, role, ward, pincode, created_at FROM users")
    print_table(cur, "TABLE: users (Citizens & Admins)")

    cur.execute("""
        SELECT s.id, s.full_name, d.name AS department, s.active, s.created_at
        FROM staff s
        LEFT JOIN departments d ON s.department_id = d.id
    """)
    print_table(cur, "TABLE: staff (Municipal Officers)")

    cur.execute("""
        SELECT id, complaint_number, title, category, priority, status, created_at
        FROM complaints
        ORDER BY id DESC
        LIMIT 10
    """)
    print_table(cur, "TABLE: complaints (Recent 10)")

    conn.close()
    print("\nTip: To run custom SQL in terminal, run:")
    print('  python view_database.py "SELECT * FROM users WHERE role=\'admin\'"')

if __name__ == "__main__":
    main()
