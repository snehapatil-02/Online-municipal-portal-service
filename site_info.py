"""Single source of truth for Shirpur-Varwade Municipal Council site information.
Values are read from environment (via .env) with safe defaults.
"""
import os
from dotenv import load_dotenv
load_dotenv()

PENDING = "Information pending"

SITE = {
    "council_name_en": "Shirpur-Varwade Municipal Council",
    "council_name_hi": "शिरपुर-वरवाडे नगर परिषद",
    "council_name_mr": "Shirpur-Varwade Municipal Council",  # English fallback
    "taluka": "Shirpur",
    "district": "Dhule",
    "state": "Maharashtra",
    "address": os.environ.get("OFFICE_ADDRESS", PENDING),
    "pincode": os.environ.get("PINCODE", PENDING),
    "office_hours": os.environ.get("OFFICE_HOURS", PENDING),
    "helpline": os.environ.get("HELPLINE", PENDING),
    "whatsapp": os.environ.get("WHATSAPP", PENDING),
    "helpdesk_email": os.environ.get("HELPDESK_EMAIL", PENDING),
    "official_website": os.environ.get("OFFICIAL_WEBSITE", PENDING),
    "pending_text": PENDING,
    "dept_lines": {
        "Roads and Public Works": os.environ.get("DEPT_ROADS", PENDING),
        "Water Supply": os.environ.get("DEPT_WATER", PENDING),
        "Sanitation and Garbage Collection": os.environ.get("DEPT_SANITATION", PENDING),
        "Drainage and Sewerage": os.environ.get("DEPT_DRAINAGE", PENDING),
        "Electrical and Street Lighting": os.environ.get("DEPT_ELECTRICAL", PENDING),
        "Parks and Public Infrastructure": os.environ.get("DEPT_PARKS", PENDING),
    },
    "copyright_year": "2026",
    "complaint_prefix": "SVN",
}
