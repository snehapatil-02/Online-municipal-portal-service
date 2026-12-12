/**
 * Shirpur-Warwade Municipal Council: Multilingual Engine (English default, Hindi toggle)
 * Provides seamless in-browser translation, reactive UI updates,
 * and state persistence for civic accessibility and citizen engagement.
 */

const TRANSLATIONS = {
  "en": {
    "brand_title": "Shirpur-Warwade Municipal Council",
    "brand_subtitle": "Dist. Dhule, Maharashtra",
    "topbar_gov": "Government of Maharashtra • Urban Development Department",
    "topbar_helpline": "24x7 Control Room / Helpline:",
    "skip_to_content": "Skip to Content",
    "font_size_label": "Font:",
    "contrast_label": "Contrast",
    "nav_search_placeholder": "Search services, tenders, departments...",
    "nav_search_btn": "Search",
    "nav_menu_label": "Menu",
    "btn_citizen_login": "Citizen Login",
    "btn_register": "Register",
    "btn_admin_portal": "Admin Portal",
    "btn_sign_out": "Sign Out",
    "nav_admin_role_badge": "Administrator",
    "nav_home": "Home",
    "nav_about_council": "About Council",
    "nav_overview": "Council Overview & Mission",
    "nav_leadership": "Council Leadership",
    "nav_wards": "Ward Map & Structure",
    "nav_charter": "Citizen Charter & Responsibilities",
    "nav_admin": "Administration",
    "nav_depts": "Municipal Departments",
    "nav_officers": "Officers Directory",
    "nav_staff": "Staff Structure & Roles",
    "nav_admin_portal_menu": "Municipal Admin Portal",
    "nav_citizen_services": "Citizen Services",
    "nav_lodge_grievance": "Lodge Grievance / Complaint",
    "nav_track_status": "Track Complaint Status",
    "nav_service_catalog": "Municipal Service Catalog",
    "nav_resolution_lifecycle": "Resolution Lifecycle & SLA",
    "nav_citizen_dashboard": "Citizen Dashboard",
    "nav_rti": "RTI (Right to Information)",
    "nav_rti_overview": "RTI Act 2005 Overview",
    "nav_pio_directory": "Public Information Officers Directory",
    "nav_proactive_disclosures": "Proactive Disclosures (Sec 4)",
    "nav_tenders_notices": "Tenders & Notices",
    "nav_active_tenders": "Active E-Tenders & Auctions",
    "nav_public_notices": "Public Notices & Circulars",
    "nav_recruitment": "Recruitment & Results",
    "nav_contact": "Contact Us",
    "nav_emergency_room": "24x7 Emergency Control Room",
    "nav_dept_directory": "Department Telephone Directory",
    "nav_headquarters": "Council Headquarters Address",
    "nav_admin_dashboard": "Admin Dashboard",
    "nav_services": "Services",
    "nav_how_it_works": "How It Works",
    "nav_my_complaints": "My Complaints",
    "nav_submit_request": "Submit Request",
    "nav_manage_complaints": "Manage Complaints",
    "nav_departments": "Departments",
    "nav_notifications": "Notifications",
    "hero_title_1": "Transparent & Accountable Governance",
    "hero_desc_1": "Access RTI information, resolutions, budgets and audit reports — all publicly available for the citizens of Shirpur.",
    "hero_btn_rti": "View RTI Info →",
    "hero_btn_budget": "Budget Report",
    "hero_title_2": "Clean, Green & Smart Shirpur",
    "hero_desc_2": "Partnering with every citizen of Shirpur Warwade for zero-waste neighborhoods, 100% door-to-door waste collection, and rapid civic repairs.",
    "hero_btn_sanitation": "Lodge Sanitation Grievance →",
    "hero_btn_catalog": "Municipal Services Catalog",
    "hero_title_3": "Citizen-Centric Digital Municipal Services",
    "hero_desc_3": "Report road potholes, drinking water leaks, and streetlight outages with photographic proof. Track resolution status in real time.",
    "hero_btn_track": "Track Grievance Status →",
    "hero_btn_emergency": "Emergency Helpline",
    "ticker_badge_label": "LIVE UPDATES",
    "ticker_text_1": "Public Awareness & 24x7 Citizen Grievance Redressal Active — Shirpur-Warwade Municipal Council.",
    "ticker_text_2": "Shirpur-Warwade Municipal Council: Transparent Digital Municipal Services & Ward Tracking Operational.",
    "ticker_text_3": "Civic Emergency Control Room: 02563-255010 | Toll-Free Helpline: 1800-233-4254",
    "hero_badge": "🌟 MUNICIPAL CIVIC GOVERNANCE PORTAL",
    "hero_title": "Transparent & Accountable Governance",
    "hero_desc": "Empowering citizens to report civic grievances, track resolutions in real-time, and partner with local municipal departments for cleaner, safer, and better-governed urban neighborhoods.",
    "btn_register_citizen": "🚀 Register as Citizen",
    "btn_citizen_signin": "🔑 Citizen Sign In",
    "btn_admin_portal_btn": "🏛️ Municipal Admin Portal",
    "btn_submit_complaint": "📝 Submit New Complaint",
    "btn_view_dashboard": "📊 View Citizen Dashboard",
    "btn_admin_dashboard": "💼 Go to Admin Dashboard",
    "stat_total_complaints": "Total Grievances Filed",
    "stat_resolved_complaints": "Resolved Grievances",
    "stat_active_departments": "Active Departments",
    "workflow_eyebrow": "Workflow Transparency",
    "workflow_title": "The 4-Step Municipal Resolution Lifecycle",
    "workflow_desc": "Every service grievance follows an auditable, timestamped workflow from citizen submission to on-ground municipal rectification.",
    "step1_title": "1. Submitted",
    "step1_desc": "Citizen files an issue online with photographic evidence, street location, and category. A unique tracking reference number is generated instantly.",
    "step2_title": "2. Assigned",
    "step2_desc": "Municipal central administration inspects the priority and routes the grievance to the dedicated department (Roads, Water, Sanitation, Electrical).",
    "step3_title": "3. In Progress",
    "step3_desc": "Field repair crews and specialized contractors are deployed to the site. Operational remarks and status progress updates are recorded in real-time.",
    "step4_title": "4. Resolved",
    "step4_desc": "Work is inspected and certified complete. Citizen receives instant in-app resolution notification with detailed administrative remarks.",
    "lang_section_badge": "🌐 MULTILINGUAL CIVIC ASSISTANCE",
    "lang_section_title": "Citizen Support in Your Preferred Language",
    "lang_section_desc": "We are dedicated to citizen comfort. Choose between English and Hindi for convenient, respectful, and crystal-clear civic interaction.",
    "tab_english": "🇬🇧 English Portal",
    "tab_hindi": "🇮🇳 हिंदी नागरिक अनुभाग",
    "tab_both": "🌐 View Both Portals",
    "english_card_badge": "Government of Maharashtra & Municipal Services",
    "english_card_title": "Citizen Facilitation & English Help Center",
    "english_card_intro": "For your convenience and ease of access, the Shirpur-Warwade Municipal Council portal is available in full English. Report and resolve any municipal issue in your neighborhood directly from home.",
    "english_f1_title": "Fast Grievance Submission",
    "english_f1_desc": "Submit a complaint in under 2 minutes with photos, exact address, and department selection without visiting council offices.",
    "english_f2_title": "Live Status Tracking",
    "english_f2_desc": "Track real-time progress, assigned field officers, and inspect inspection reports 24x7 online.",
    "english_f3_title": "Civic Helpline & Assistance",
    "english_f3_desc": "Shirpur-Warwade Control Room (02563-255010) and Toll-Free Helpline (1800-233-4254) are operational 24x7.",
    "btn_switch_english": "English Portal Active",
    "btn_english_lodge": "📝 Submit New Complaint",
    "hindi_card_badge": "नगर परिषद नागरिक सेवा एवं शिकायत निवारण",
    "hindi_card_title": "नागरिक सुविधा एवं हिंदी भाषा सहायता केंद्र",
    "hindi_card_intro": "सभी नागरिकों की सहूलियत और आराम के लिए शिरपुर-वरवाडे नगर परिषद पोर्टल पूर्ण हिंदी भाषा में उपलब्ध है। आपके क्षेत्र की सड़क मरम्मत, पेयजल, स्ट्रीटलाइट, सीवरेज अथवा कचरा प्रबंधन की समस्याओं का त्वरित और पारदर्शी समाधान पाएं।",
    "hindi_f1_title": "सरल ऑनलाइन शिकायत",
    "hindi_f1_desc": "बिना किसी कतार या कार्यालय गए, फोटो और सही पते के साथ मात्र 2 मिनट में अपनी शिकायत ऑनलाइन दर्ज करें।",
    "hindi_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "hindi_f2_desc": "अपनी शिकायत की वास्तविक प्रगति, संबंधित विभाग और क्षेत्रीय अधिकारी की जांच रिपोर्ट कभी भी ऑनलाइन देखें।",
    "hindi_f3_title": "24x7 हेल्पलाइन व सहायता",
    "hindi_f3_desc": "नगर परिषद हेल्पलाइन और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।",
    "btn_switch_hindi": "हिंदी में पोर्टल देखें (Switch to Hindi)",
    "btn_hindi_lodge": "📝 नई शिकायत दर्ज करें",
    "services_eyebrow": "Service Catalog",
    "services_title": "What Can You Report?",
    "services_desc": "Comprehensive coverage of urban services managed by your local Municipal Council.",
    "cat_roads_title": "Road Damage & Potholes",
    "cat_roads_desc": "Report hazardous potholes, damaged asphalt, missing road dividers, and broken speed breakers.",
    "cat_water_title": "Water Supply Problems",
    "cat_water_desc": "Report burst drinking water mains, contaminated tap supply, low distribution pressure, and leaking valves.",
    "cat_garbage_title": "Garbage & Sanitation",
    "cat_garbage_desc": "Report uncollected commercial dumpsters, roadside garbage piles, missed door-to-door waste pickups, and dead animals.",
    "cat_drainage_title": "Drainage & Sewerage",
    "cat_drainage_desc": "Report overflowing sewer lines, clogged storm drains causing street waterlogging, and missing manhole covers.",
    "cat_lights_title": "Streetlight Outages",
    "cat_lights_desc": "Report dark street poles, blinking bulbs, damaged control boxes, and exposed municipal wiring.",
    "cat_parks_title": "Parks & Public Property",
    "cat_parks_desc": "Report broken playground swings, fallen tree branches blocking sidewalks, damaged park benches, and civic vandalism.",
    "caps_eyebrow": "Key Platform Capabilities",
    "caps_title": "Built for Accountable Municipal Service",
    "cap1_title": "Photographic Evidence",
    "cap1_desc": "Upload photos of the civic defect. Securely stored and served only to assigned field officers and authenticated citizens.",
    "cap2_title": "Real-Time Status Tracking",
    "cap2_desc": "Check your complaint's progress at any hour using its reference code without visiting municipal ward offices in person.",
    "cap3_title": "Centralized Administration",
    "cap3_desc": "Municipal officers prioritize urgent requests, assign departments, track staff performance, and log verifiable audit trails.",
    "cap4_title": "In-App Citizen Alerts",
    "cap4_desc": "Receive immediate notifications whenever status changes or when administrative inspection remarks are submitted.",
    "benefits_citizen_title": "👥 Benefits for Citizens",
    "b_c1": "✔️ No Paperwork: Eliminate physical ward office visits and manual paper registration forms.",
    "b_c2": "✔️ Transparent Tracking: Complete timeline of which officer or department is handling the issue.",
    "b_c3": "✔️ Photo Verification: Attach photos showing exact location and severity of the defect.",
    "b_c4": "✔️ Privacy Protected: Your complaints and profile are strictly isolated and never shown to other users.",
    "benefits_admin_title": "🏛️ Benefits for Municipal Administration",
    "b_a1": "✔️ Department Dispatch: Instantly route complaints to Roads, Water, Sanitation, and Electrical engineers.",
    "b_a2": "✔️ Priority Triage: Direct emergency safety hazards to response teams before minor cosmetic issues.",
    "b_a3": "✔️ Transparent Audit Trails: Every assignment, progress remark, and resolution timestamp is permanently logged.",
    "b_a4": "✔️ Analytics & Metrics: Real-time charts of complaint trends, resolution ratios, and backlog counts.",
    "submit_heading": "Submit Municipal Service Request / Complaint",
    "submit_subheading": "Fill in the details below to report an issue to your municipal council",
    "label_title": "Complaint Title",
    "placeholder_title": "e.g. Deep pothole damaging vehicles on Main St",
    "help_title": "Provide a concise, descriptive title (minimum 5 characters)",
    "label_category": "Municipal Category",
    "select_category": "-- Select Municipal Category --",
    "help_category": "Automatically routes to the appropriate municipal department",
    "label_priority": "Priority Level",
    "help_priority": "Select \"Urgent\" for immediate public safety hazards",
    "label_location": "Exact Location / Street Address",
    "placeholder_location": "e.g. Sector 14, Crossroad 3",
    "help_location": "Street name, crossroad, or area name",
    "label_landmark": "Nearby Landmark",
    "placeholder_landmark": "e.g. Opposite City Hospital / Metro Gate 2",
    "help_landmark": "Helps inspection crews find the spot quickly",
    "label_description": "Detailed Description",
    "placeholder_description": "Describe the problem, severity, duration, and any public safety risks...",
    "help_description": "Please be specific (minimum 15 characters). Accurate details accelerate municipal resolution.",
    "label_photo": "Attach Photo / Evidence (Optional)",
    "help_photo": "Accepted formats: JPG, JPEG, PNG. Max file size: 5 MB. Visual evidence helps verify issues quickly.",
    "btn_clear_form": "Clear Form",
    "btn_submit_grievance": "Submit Grievance to Municipality",
    "status_submitted": "Submitted",
    "status_assigned": "Assigned",
    "status_in_progress": "In Progress",
    "status_resolved": "Resolved",
    "priority_low": "Low",
    "priority_medium": "Medium",
    "priority_high": "High",
    "priority_urgent": "Urgent",
    "footer_about_title": "Shirpur-Warwade Municipal Council",
    "footer_about_text": "A centralized digital municipal service request and complaint management platform designed to foster civic participation, streamline municipal workflows, and promote transparency.",
    "footer_division": "🏛️ Shirpur-Warwade Municipal Council Service Portal",
    "footer_services_title": "Citizen Services",
    "footer_link_submit": "Submit New Complaint",
    "footer_link_track": "Track Service Request",
    "footer_link_catalog": "Municipal Service Catalog",
    "footer_link_lifecycle": "Resolution Lifecycle",
    "footer_admin_title": "Administration & Portal",
    "footer_link_admin": "Municipal Admin Login",
    "footer_link_about": "About Council Overview",
    "footer_link_contact": "Department Directory",
    "footer_help_title": "Citizen Helpline & Support",
    "footer_available": "Mon – Sat, 10:00 AM – 5:45 PM (24x7 Emergency Control Room Operational)",
    "footer_copyright": "All rights reserved.",
    "stat_in_progress_complaints": "In-Progress Cases",
    "footer_address": "Municipal Council Bhavan, Main Road, Shirpur, Dist. Dhule – 425405",
    "footer_helpline_label": "Civic Helpline:",
    "footer_email_label": "Email:",
    "weather_strip_title": "Shirpur City Live Weather & Civic Desk",
    "weather_live_badge": "LIVE",
    "weather_desk_badge": "LOCAL DESK",
    "weather_fallback_cond": "Clear / Seasonal",
    "weather_temp_label": "Temperature",
    "weather_humidity_label": "Humidity",
    "weather_wind_label": "Wind Speed",
    "weather_hours_label": "Control Room",
    "contact_banner_sub": "24x7 Control Room, Department Telephone Directory & Headquarters Address",
    "contact_banner_desc": "Verified helpline numbers, STD 02563 department extensions, and civic emergency services for all citizens of Shirpur & Warwade.",
    "contact_emergency_title": "24x7 Emergency Control Room & Helplines",
    "emer_ctrl_title": "Shirpur Municipal Control Room",
    "emer_ctrl_sub": "24x7 Civic Emergency & Grievance Desk",
    "emer_ctrl_line_label": "Control Room:",
    "emer_tollfree_label": "Toll-Free Desk:",
    "emer_ctrl_note": "Municipal Council Bhavan, Main Road, Shirpur",
    "emer_fire_title": "Fire Brigade Shirpur",
    "emer_fire_sub": "Fire, Flood & Emergency Rescue",
    "emer_emergency_label": "Emergency Shortcode:",
    "emer_station_label": "Fire Control Room:",
    "emer_fire_addr": "Karvand Road Fire Station, Shirpur – 425405",
    "emer_police_title": "Police Station Shirpur",
    "emer_police_sub": "Law Enforcement & Public Safety",
    "emer_direct_label": "Station Direct:",
    "emer_police_addr": "Subhash Road, Bazar Chowk, Shirpur – 425405",
    "emer_hosp_title": "Sub-District Hospital / Ambulance",
    "emer_hosp_sub": "24x7 Trauma Care & Ambulance",
    "emer_amb_label": "Ambulance:",
    "emer_hosp_direct_label": "Hospital Direct:",
    "emer_hosp_addr": "Near Mumbai-Agra Highway (NH-52), Shirpur",
    "dir_title": "Department Telephone Directory (STD Code: 02563)",
    "dir_subtitle": "Direct telephone extensions, designated officers, and service counters at Municipal Council Bhavan, Shirpur.",
    "dir_std_badge": "STD: 02563 • PIN: 425405",
    "dir_col_dept": "Department",
    "dir_col_officer": "Officer Designation",
    "dir_col_phone": "Telephone & Extension",
    "dir_col_counter": "Counter",
    "dept_water": "Water Supply & Drainage",
    "desig_water": "Hydraulic & Water Works Engineer",
    "dept_pwd": "Public Works & Roads",
    "desig_pwd": "Municipal Civil Engineer (PWD)",
    "dept_sanitation": "Solid Waste & Sanitation",
    "desig_sanitation": "Chief Sanitary Inspector",
    "dept_electrical": "Street Lighting & Electrical",
    "desig_electrical": "Junior Electrical Engineer",
    "dept_tax": "Property Tax & Assessment",
    "desig_tax": "Tax Superintendent",
    "dept_birth_death": "Birth & Death Registration",
    "desig_birth_death": "Registrar (Birth & Death)",
    "dept_town_planning": "Town Planning & Building Permissions",
    "desig_town_planning": "Town Planning Officer",
    "dept_health": "Health & Epidemic Control",
    "desig_health": "Municipal Health Officer",
    "hq_title": "Council Headquarters Address",
    "hq_postal_label": "Full Postal Address:",
    "hq_postal_value": "Municipal Council Bhavan, Main Road, Near Shivaji Chowk, Shirpur, Taluka Shirpur, District Dhule, Maharashtra – 425405",
    "hq_ward_label": "Ward Office Coverage:",
    "hq_ward_value": "Shirpur & Warwade Municipal Limits (17 Administrative Prabhags / Wards)",
    "hq_gps_label": "GPS Coordinates:",
    "hq_helpline_label": "24x7 Helpline:",
    "hq_email_label": "Official Email:",
    "hq_hours_label": "Office Hours:",
    "hq_hours_value": "Monday – Saturday, 10:00 AM – 5:45 PM (2nd & 4th Saturdays Closed; 24x7 Emergency Control Room Operational)",
    "hq_osm_btn": "🗺️ Open in OpenStreetMap",
    "hq_gmaps_btn": "📍 Open in Google Maps",
    "hq_map_title": "Shirpur-Warwade Municipal Council Location Map",
    "officers_rti_title": "⚖️ Key Municipal & RTI Public Information Officers",
    "off_co_title": "Chief Officer (Appellate Authority)",
    "off_pio_title": "Public Information Officer (PIO)",
    "off_apio_title": "Assistant PIOs (Department Heads)",
    "special_helplines_title": "🛡️ State & National Citizen Support Helplines",
    "hl_women": "Women Safety Helpline:",
    "hl_child": "Childline Helpline:",
    "hl_senior": "Senior Citizen Support:",
    "hl_disaster": "Dhule Disaster Control Room:",
    "hl_cyber": "National Cyber Crime Helpline:",
    "btn_dept_login": "Department Login",
    "nav_dept_dashboard": "Department Dashboard",
    "nav_dept_portal_menu": "Department Officer Portal",
    "dept_login_title": "Shirpur-Warwade Municipal Council Department Portal",
    "dept_login_badge": "Department Officer Field Operations Portal",
    "dept_login_sub": "Sign in with your assigned municipal department account to inspect, update, and resolve grievances.",
    "dept_demo_toggle": "🔑 Demo Department Credentials (Click to View & Auto-Fill)",
    "dept_shared_pwd_label": "Shared Demo Password:",
    "dept_email_label": "Department Officer Email",
    "dept_pwd_label": "Password",
    "dept_signin_btn": "Sign In to Department Portal",
    "dept_dash_badge": "Department Officer Operations Desk",
    "dept_officer_label": "Officer:",
    "dept_kpi_assigned": "Assigned to Department",
    "dept_kpi_assigned_sub": "Awaiting field action",
    "dept_kpi_in_progress": "In Progress",
    "dept_kpi_in_progress_sub": "Active on-site inspection/repair",
    "dept_kpi_resolved": "Resolved",
    "dept_kpi_resolved_sub": "Completed & closed by department",
    "dept_kpi_total": "Total Department Cases",
    "dept_kpi_total_sub": "Strictly filtered to your department",
    "dept_queue_title": "Assigned Department Complaints Queue",
    "dept_queue_sub": "Update field progress, attach resolution evidence, and close resolved citizen grievances.",
    "dept_filter_btn": "Filter",
    "dept_col_ref": "Complaint Ref",
    "dept_col_citizen": "Citizen",
    "dept_col_issue": "Title, Ward & Latest Remarks",
    "dept_col_priority": "Priority",
    "dept_col_status": "Status",
    "dept_col_update": "Field Action",
    "dept_btn_update": "🔧 Update / Resolve",
    "dept_empty_title": "No complaints assigned matching this filter",
    "dept_empty_sub": "When an administrator assigns a grievance to your department, it will appear here immediately.",
    "dept_modal_title": "🔧 Department Field Inspection & Status Update",
    "dept_status_label": "Update Status",
    "dept_remarks_label": "Field Inspection / Resolution Remarks",
    "dept_photo_label": "Upload Field Resolution Photo (Optional)",
    "dept_photo_help": "Accepted formats: JPG, JPEG, PNG (Max 5 MB). Visible to Admin and Citizen.",
    "btn_cancel": "Cancel",
    "dept_submit_btn": "✓ Submit Field Update",
    "admin_latest_dept_remark": "Dept Remark:"
  },
  "hi": {
    "brand_title": "शिरपुर-वरवाडे नगर परिषद",
    "brand_subtitle": "धुले जिला, महाराष्ट्र",
    "topbar_gov": "महाराष्ट्र शासन • नगर विकास विभाग",
    "topbar_helpline": "२४x७ नियंत्रण कक्ष / हेल्पलाइन:",
    "skip_to_content": "मुख्य सामग्री पर जाएं",
    "font_size_label": "अक्षर:",
    "contrast_label": "कंट्रास्ट",
    "nav_search_placeholder": "सेवाएं, निविदाएं, विभाग खोजें...",
    "nav_search_btn": "खोजें",
    "nav_menu_label": "मेनू",
    "btn_citizen_login": "नागरिक लॉगिन",
    "btn_register": "पंजीकरण",
    "btn_admin_portal": "प्रशासन पोर्टल",
    "btn_sign_out": "साइन आउट",
    "nav_admin_role_badge": "प्रशासक",
    "nav_home": "मुख्य पृष्ठ",
    "nav_about_council": "नगर परिषद परिचय",
    "nav_overview": "परिषद अवलोकन एवं उद्देश्य",
    "nav_leadership": "परिषद नेतृत्व",
    "nav_wards": "प्रभाग संरचना एवं वार्ड विवरण",
    "nav_charter": "नागरिक अधिकार पत्र एवं कर्तव्य",
    "nav_admin": "प्रशासन",
    "nav_depts": "नगरपालिका विभाग",
    "nav_officers": "अधिकारी निर्देशिका",
    "nav_staff": "कर्मचारी एवं पद संरचना",
    "nav_admin_portal_menu": "नगरपालिका प्रशासन पोर्टल",
    "nav_citizen_services": "नागरिक सेवाएं",
    "nav_lodge_grievance": "शिकायत दर्ज करें",
    "nav_track_status": "शिकायत स्थिति ट्रैक करें",
    "nav_service_catalog": "नागरिक सेवा सूची",
    "nav_resolution_lifecycle": "समाधान प्रक्रिया एवं समयसीमा",
    "nav_citizen_dashboard": "नागरिक डैशबोर्ड",
    "nav_rti": "सूचना का अधिकार (RTI)",
    "nav_rti_overview": "सूचना का अधिकार अधिनियम २००५ विवरण",
    "nav_pio_directory": "जन सूचना अधिकारी निर्देशिका",
    "nav_proactive_disclosures": "स्वेच्छा प्रकटीकरण (धारा ४)",
    "nav_tenders_notices": "निविदा एवं सूचनाएं",
    "nav_active_tenders": "सक्रिय ई-निविदा एवं नीलामी",
    "nav_public_notices": "सार्वजनिक सूचनाएं एवं परिपत्र",
    "nav_recruitment": "भर्ती एवं परीक्षा परिणाम",
    "nav_contact": "संपर्क करें",
    "nav_emergency_room": "२४x७ आपातकालीन नियंत्रण कक्ष",
    "nav_dept_directory": "विभागीय दूरभाष निर्देशिका",
    "nav_headquarters": "मुख्यालय का पता",
    "nav_admin_dashboard": "प्रशासन डैशबोर्ड",
    "nav_services": "सेवाएं",
    "nav_how_it_works": "कार्यप्रणाली",
    "nav_my_complaints": "मेरी शिकायतें",
    "nav_submit_request": "शिकायत दर्ज करें",
    "nav_manage_complaints": "शिकायत प्रबंधन",
    "nav_departments": "विभाग सूची",
    "nav_notifications": "सूचनाएं",
    "hero_title_1": "पारदर्शी एवं जवाबदेह नागरिक प्रशासन",
    "hero_desc_1": "सूचना का अधिकार (RTI), प्रस्ताव, बजट और ऑडिट रिपोर्ट — सभी शिरपुर के नागरिकों के लिए ऑनलाइन उपलब्ध।",
    "hero_btn_rti": "RTI जानकारी देखें →",
    "hero_btn_budget": "बजट रिपोर्ट",
    "hero_title_2": "स्वच्छ, हरित एवं स्मार्ट शिरपुर",
    "hero_desc_2": "शिरपुर-वरवाडे के नागरिकों के सहयोग से कचरा-मुक्त क्षेत्र और त्वरित सार्वजनिक सेवाओं का संकल्प।",
    "hero_btn_sanitation": "स्वच्छता शिकायत दर्ज करें →",
    "hero_btn_catalog": "नागरिक सेवा सूची",
    "hero_title_3": "नागरिक-केंद्रित डिजिटल नगरपालिका सेवाएं",
    "hero_desc_3": "सड़क, गड्ढा, जलापूर्ति और स्ट्रीटलाइट की शिकायत फोटो सहित दर्ज करें और लाइव स्थिति देखें।",
    "hero_btn_track": "शिकायत स्थिति जांचें →",
    "hero_btn_emergency": "आपातकालीन हेल्पलाइन",
    "ticker_badge_label": "ताज़ा अपडेट्स",
    "ticker_text_1": "शिरपुर-वरवाडे नगर परिषद: जन जागरूकता एवं 24x7 ऑनलाइन नागरिक शिकायत निवारण सक्रिय।",
    "ticker_text_2": "शिरपुर-वरवाडे नगर परिषद: पारदर्शी डिजिटल नगर सेवाएं एवं वार्ड-वार ट्रैकिंग उपलब्ध।",
    "ticker_text_3": "आपातकालीन नियंत्रण कक्ष: 02563-255010 | टोल-फ्री हेल्पलाइन: 1800-233-4254",
    "hero_badge": "🌟 नगर परिषद नागरिक सेवा एवं शिकायत निवारण पोर्टल",
    "hero_title": "पारदर्शी एवं जवाबदेह नागरिक प्रशासन",
    "hero_desc": "अपने शहर की समस्याओं की ऑनलाइन शिकायत दर्ज करें, वास्तविक समय में निवारण प्रगति देखें और अपने नगर को स्वच्छ व सुरक्षित बनाने में नगर परिषद का सहयोग करें।",
    "btn_register_citizen": "🚀 नागरिक पंजीकरण करें",
    "btn_citizen_signin": "🔑 नागरिक साइन इन",
    "btn_admin_portal_btn": "🏛️ नगर परिषद प्रशासक पोर्टल",
    "btn_submit_complaint": "📝 नई शिकायत दर्ज करें",
    "btn_view_dashboard": "📊 नागरिक डैशबोर्ड देखें",
    "btn_admin_dashboard": "💼 प्रशासन डैशबोर्ड खोलें",
    "stat_total_complaints": "कुल दर्ज शिकायतें",
    "stat_resolved_complaints": "सफलतापूर्वक हल शिकायतें",
    "stat_active_departments": "सक्रिय नगर परिषद विभाग",
    "workflow_eyebrow": "पारदर्शी कार्यप्रणाली",
    "workflow_title": "शिकायत निवारण के 4 सरल चरण",
    "workflow_desc": "हर शिकायत दर्ज होने से लेकर धरातल पर काम पूरा होने तक पूरी तरह पारदर्शी और समयबद्ध होती है।",
    "step1_title": "1. दर्ज की गई (Submitted)",
    "step1_desc": "नागरिक फोटो, सटीक पते और श्रेणी के साथ ऑनलाइन शिकायत दर्ज करते हैं। तुरंत ट्रैकिंग नंबर जारी होता है।",
    "step2_title": "2. आवंटित (Assigned)",
    "step2_desc": "नगर परिषद प्रशासन प्राथमिकता जांचकर शिकायत को संबंधित विभाग (सड़क, जल, स्वच्छता, विद्युत) को सौंपता है।",
    "step3_title": "3. प्रगति पर (In Progress)",
    "step3_desc": "फील्ड कर्मचारी मौके पर पहुंचकर कार्य शुरू करते हैं और पोर्टल पर काम की स्थिति अपडेट करते हैं।",
    "step4_title": "4. हल किया गया (Resolved)",
    "step4_desc": "कार्य पूरा होने के बाद निरीक्षण कर शिकायत बंद की जाती है और नागरिक को त्वरित सूचना मिलती है।",
    "lang_section_badge": "🌐 बहुभाषी नागरिक सहायता अनुभाग",
    "lang_section_title": "अपनी सहज भाषा में नागरिक सेवाएं और सहायता",
    "lang_section_desc": "सभी नागरिकों की सहूलियत और आराम के लिए यह पोर्टल पूर्ण रूप से अंग्रेजी और हिंदी में उपलब्ध है। अपनी पसंदीदा भाषा चुनें।",
    "tab_english": "🇬🇧 अंग्रेजी पोर्टल",
    "tab_hindi": "🇮🇳 हिंदी नागरिक अनुभाग",
    "tab_both": "🌐 दोनों भाषाएं देखें",
    "english_card_badge": "महाराष्ट्र शासन एवं नगर परिषद सेवाएं",
    "english_card_title": "नागरिक सुविधा एवं अंग्रेजी सहायता केंद्र",
    "english_card_intro": "आपकी सुविधा और आसान पहुंच के लिए शिरपुर-वरवाडे नगर परिषद पोर्टल पूर्ण अंग्रेजी में उपलब्ध है। घर बैठे अपने क्षेत्र की किसी भी नगरपालिका समस्या का समाधान पाएं।",
    "english_f1_title": "त्वरित शिकायत पंजीकरण",
    "english_f1_desc": "बिना कार्यालय गए फोटो, सटीक पते और विभाग के साथ मात्र २ मिनट में शिकायत दर्ज करें।",
    "english_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "english_f2_desc": "अपनी शिकायत की वास्तविक प्रगति और संबंधित अधिकारियों की रिपोर्ट 24x7 ऑनलाइन देखें।",
    "english_f3_title": "नागरिक हेल्पलाइन व संपर्क",
    "english_f3_desc": "शिरपुर-वरवाडे नियंत्रण कक्ष (02563-255010) और टोल-फ्री हेल्पलाइन (1800-233-4254) सदैव आपकी सहायता हेतु तत्पर।",
    "btn_switch_english": "अंग्रेजी पोर्टल में देखें",
    "btn_english_lodge": "📝 नई शिकायत दर्ज करें",
    "hindi_card_badge": "नगर परिषद नागरिक सेवा एवं शिकायत निवारण",
    "hindi_card_title": "नागरिक सुविधा एवं हिंदी भाषा सहायता केंद्र",
    "hindi_card_intro": "सभी नागरिकों की सहूलियत और आराम के लिए शिरपुर-वरवाडे नगर परिषद पोर्टल पूर्ण हिंदी भाषा में उपलब्ध है। आपके क्षेत्र की सड़क मरम्मत, पेयजल, स्ट्रीटलाइट, सीवरेज अथवा कचरा प्रबंधन की समस्याओं का त्वरित और पारदर्शी समाधान पाएं।",
    "hindi_f1_title": "सरल ऑनलाइन शिकायत",
    "hindi_f1_desc": "बिना किसी कतार या कार्यालय गए, फोटो और सही पते के साथ मात्र 2 मिनट में अपनी शिकायत ऑनलाइन दर्ज करें।",
    "hindi_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "hindi_f2_desc": "अपनी शिकायत की वास्तविक प्रगति, संबंधित विभाग और क्षेत्रीय अधिकारी की जांच रिपोर्ट कभी भी ऑनलाइन देखें।",
    "hindi_f3_title": "24x7 हेल्पलाइन व सहायता",
    "hindi_f3_desc": "शिरपुर-वरवाडे नगर परिषद हेल्पलाइन (02563-255010) एवं टोल-फ्री (1800-233-4254) 24x7 आपकी सेवा में तत्पर।",
    "btn_switch_hindi": "हिंदी पोर्टल सक्रिय",
    "btn_hindi_lodge": "📝 नई शिकायत दर्ज करें",
    "services_eyebrow": "नागरिक सेवा सूची",
    "services_title": "आप किन समस्याओं की शिकायत कर सकते हैं?",
    "services_desc": "आपकी स्थानीय नगर परिषद द्वारा प्रदान की जाने वाली सभी प्रमुख शहरी सेवाओं की सूची।",
    "cat_roads_title": "सड़क क्षति एवं गड्ढे",
    "cat_roads_desc": "सड़क के खतरनाक गड्ढे, उखड़ा डामर, टूटे डिवाइडर और स्पीड ब्रेकर की मरम्मत की शिकायत दर्ज करें।",
    "cat_water_title": "पेयजल आपूर्ति समस्याएं",
    "cat_water_desc": "पानी की पाइपलाइन लीकेज, गंदा या दूषित पानी, कम दबाव और वाल्व की खराबी की शिकायत करें।",
    "cat_garbage_title": "कचरा एवं स्वच्छता प्रबंधन",
    "cat_garbage_desc": "ओवरफ्लो कूड़ेदान, सड़क किनारे कचरे का ढेर, डोर-टू-डोर गाड़ी न आना और मृत पशु हटाने की शिकायत करें।",
    "cat_drainage_title": "नाली एवं सीवरेज निकासी",
    "cat_drainage_desc": "उफनते सीवर, बंद नालियां, जलभराव और खुले मैनहोल ढक्कन की तुरंत शिकायत दर्ज करें।",
    "cat_lights_title": "स्ट्रीटलाइट एवं प्रकाश व्यवस्था",
    "cat_lights_desc": "बंद स्ट्रीटलाइट, टूटे खंभे, खराब लाइटें और खुली खतरनाक तारों की शिकायत करें।",
    "cat_parks_title": "पार्क एवं सार्वजनिक संपत्ति",
    "cat_parks_desc": "पार्क में टूटे झूले, खतरनाक झुकी पेड़ की शाखाएं, टूटी बाउंड्री और सार्वजनिक संपत्ति की क्षति दर्ज करें।",
    "caps_eyebrow": "प्लेटफॉर्म की मुख्य क्षमताएं",
    "caps_title": "जवाबदेह और पारदर्शी नगर परिषद सेवा हेतु निर्मित",
    "cap1_title": "फोटो साक्ष्य संलग्न करने की सुविधा",
    "cap1_desc": "समस्या की फोटो अपलोड करें, जिससे फील्ड टीम को मौके पर पहुंचकर समस्या हल करने में आसानी होती है।",
    "cap2_title": "वास्तविक समय (Live) ट्रैकिंग",
    "cap2_desc": "बिना दफ्तर के चक्कर काटे, अपने संदर्भ कोड से 24x7 कभी भी शिकायत की स्थिति जांचें।",
    "cap3_title": "केंद्रीकृत प्रशासन व निगरानी",
    "cap3_desc": "वरिष्ठ अधिकारी तात्कालिकता तय कर तुरंत संबंधित विभागों को कार्य आवंटित करते हैं।",
    "cap4_title": "त्वरित इन-ऐप नागरिक अलर्ट",
    "cap4_desc": "शिकायत की स्थिति बदलते ही या प्रशासनिक टिप्पणी जुड़ते ही नागरिक को तुरंत सूचना मिलती है।",
    "benefits_citizen_title": "👥 नागरिकों के लिए लाभ",
    "b_c1": "✔️ कागज-मुक्त: कार्यालय के चक्कर काटने और भौतिक फॉर्म भरने की कोई आवश्यकता नहीं।",
    "b_c2": "✔️ पारदर्शी ट्रैकिंग: किस विभाग और अधिकारी के पास कार्य है, इसकी पूरी समयरेखा दिखती है।",
    "b_c3": "✔️ फोटो सत्यापन: सटीक स्थान और समस्या की गंभीरता दिखाने के लिए फोटो जोड़ें।",
    "b_c4": "✔️ गोपनीयता सुरक्षित: आपकी व्यक्तिगत जानकारी और शिकायतें पूरी तरह सुरक्षित रहती हैं।",
    "benefits_admin_title": "🏛️ नगर परिषद प्रशासन के लिए लाभ",
    "b_a1": "✔️ त्वरित विभाग प्रेषण: सड़क, जल, स्वच्छता और विद्युत अभियंताओं को तुरंत शिकायतें भेजें।",
    "b_a2": "✔️ प्राथमिकता नियंत्रण: आपातकालीन खतरों को सबसे पहले हल करने हेतु निर्देशित करें।",
    "b_a3": "✔️ पारदर्शी ऑडिट ट्रेल: प्रत्येक आवंटन, प्रगति टिप्पणी और समाधान समय स्थायी रूप से दर्ज रहता है।",
    "b_a4": "✔️ एनालिटिक्स और सांख्यिकी: लंबित और हल की गई शिकायतों के रियल-टाइम चार्ट्स देखें।",
    "submit_heading": "नगर परिषद नागरिक शिकायत / सेवा अनुरोध दर्ज करें",
    "submit_subheading": "नगर परिषद को समस्या सूचित करने के लिए नीचे दिए गए विवरण भरें",
    "label_title": "शिकायत का शीर्षक",
    "placeholder_title": "उदा. मुख्य सड़क पर गहरा गड्ढा वाहनों को क्षतिग्रस्त कर रहा है",
    "help_title": "एक संक्षिप्त और स्पष्ट शीर्षक दें (कम से कम 5 अक्षर)",
    "label_category": "नगर परिषद श्रेणी / विभाग",
    "select_category": "-- नगर परिषद श्रेणी चुनें --",
    "help_category": "शिकायत अपने आप संबंधित नगर परिषद विभाग को भेजी जाती है",
    "label_priority": "प्राथमिकता स्तर",
    "help_priority": "तत्काल सार्वजनिक सुरक्षा खतरे के लिए \"अति-आवश्यक (Urgent)\" चुनें",
    "label_location": "सटीक पता / स्थान",
    "placeholder_location": "उदा. सेक्टर 14, क्रॉसरोड 3",
    "help_location": "सड़क का नाम, क्रॉसरोड या इलाके का नाम दर्ज करें",
    "label_landmark": "निकटतम लैंडमार्क (पहचान चिन्ह)",
    "placeholder_landmark": "उदा. सिटी हॉस्पिटल के सामने / मेट्रो गेट 2",
    "help_landmark": "निरीक्षण दल को स्थान तुरंत खोजने में मदद करता है",
    "label_description": "विस्तृत विवरण",
    "placeholder_description": "समस्या, गंभीरता, अवधि और किसी भी सार्वजनिक जोखिम का विवरण दें...",
    "help_description": "कृपया विस्तृत जानकारी दें (कम से कम 15 अक्षर)। सटीक विवरण से त्वरित समाधान होता है।",
    "label_photo": "फोटो या साक्ष्य संलग्न करें (वैकल्पिक)",
    "help_photo": "स्वीकृत प्रारूप: JPG, JPEG, PNG। अधिकतम आकार: 5 MB। फोटो से जांच में तेज़ी आती है।",
    "btn_clear_form": "फॉर्म साफ करें",
    "btn_submit_grievance": "नगर परिषद को शिकायत सबमिट करें",
    "status_submitted": "दर्ज (Submitted)",
    "status_assigned": "आवंटित (Assigned)",
    "status_in_progress": "प्रगति पर (In Progress)",
    "status_resolved": "हल किया गया (Resolved)",
    "priority_low": "निम्न (Low)",
    "priority_medium": "मध्यम (Medium)",
    "priority_high": "उच्च (High)",
    "priority_urgent": "अति-आवश्यक (Urgent)",
    "footer_about_title": "शिरपुर-वरवाडे नगर परिषद",
    "footer_about_text": "नागरिक भागीदारी बढ़ाने, कार्यप्रवाह को सुव्यवस्थित करने और पारदर्शिता को बढ़ावा देने के लिए डिज़ाइन किया गया एक आधुनिक डिजिटल नगर परिषद पोर्टल।",
    "footer_division": "🏛️ नगर परिषद नागरिक संचालन एवं जनसंपर्क प्रभाग",
    "footer_services_title": "नागरिक सेवाएं",
    "footer_link_submit": "नई शिकायत दर्ज करें",
    "footer_link_track": "शिकायत की स्थिति जांचें",
    "footer_link_catalog": "नागरिक सेवा कैटलॉग",
    "footer_link_lifecycle": "समाधान जीवनचक्र",
    "footer_admin_title": "प्रशासन एवं पोर्टल",
    "footer_link_admin": "नगर परिषद व्यवस्थापक लॉगिन",
    "footer_link_about": "परिषद परिचय एवं अवलोकन",
    "footer_link_contact": "विभाग टेलीफोन निर्देशिका",
    "footer_help_title": "हेल्पलाइन एवं नागरिक सहायता",
    "footer_available": "सोम – शनि, सुबह 10:00 – शाम 5:45 (24x7 आपातकालीन नियंत्रण कक्ष सक्रिय)",
    "footer_copyright": "सर्वाधिकार सुरक्षित।",
    "stat_in_progress_complaints": "प्रगति पर मामले",
    "footer_address": "नगर परिषद भवन, मेन रोड, शिरपुर, जिला धुले – 425405",
    "footer_helpline_label": "नागरिक हेल्पलाइन:",
    "footer_email_label": "ईमेल:",
    "weather_strip_title": "शिरपुर शहर लाइव मौसम एवं नागरिक डेस्क",
    "weather_live_badge": "लाइव",
    "weather_desk_badge": "स्थानीय डेटा",
    "weather_fallback_cond": "सामान्य मौसम",
    "weather_temp_label": "तापमान",
    "weather_humidity_label": "आर्द्रता",
    "weather_wind_label": "हवा की गति",
    "weather_hours_label": "नियंत्रण कक्ष",
    "contact_banner_sub": "24x7 नियंत्रण कक्ष, विभाग टेलीफोन निर्देशिका एवं मुख्यालय का पता",
    "contact_banner_desc": "शिरपुर और वरवाडे के सभी नागरिकों के लिए सत्यापित हेल्पलाइन नंबर, STD 02563 विभाग एक्सटेंशन और आपातकालीन सेवाएं।",
    "contact_emergency_title": "24x7 आपातकालीन नियंत्रण कक्ष एवं हेल्पलाइन",
    "emer_ctrl_title": "शिरपुर नगर परिषद नियंत्रण कक्ष",
    "emer_ctrl_sub": "24x7 नागरिक आपातकालीन एवं शिकायत डेस्क",
    "emer_ctrl_line_label": "नियंत्रण कक्ष:",
    "emer_tollfree_label": "टोल-फ्री डेस्क:",
    "emer_ctrl_note": "नगर परिषद भवन, मेन रोड, शिरपुर",
    "emer_fire_title": "अग्निशमन दल शिरपुर (फायर ब्रिगेड)",
    "emer_fire_sub": "अग्नि, बाढ़ एवं आपातकालीन बचाव",
    "emer_emergency_label": "आपातकालीन नंबर:",
    "emer_station_label": "फायर नियंत्रण कक्ष:",
    "emer_fire_addr": "करवंद रोड फायर स्टेशन, शिरपुर – 425405",
    "emer_police_title": "शिरपुर पुलिस थाना",
    "emer_police_sub": "कानून व्यवस्था एवं जन सुरक्षा",
    "emer_direct_label": "थाना डायरेक्ट:",
    "emer_police_addr": "सुभाष रोड, बाजार चौक, शिरपुर – 425405",
    "emer_hosp_title": "उप-जिला अस्पताल / एम्बुलेंस",
    "emer_hosp_sub": "24x7 चिकित्सा सहायता एवं एम्बुलेंस",
    "emer_amb_label": "एम्बुलेंस:",
    "emer_hosp_direct_label": "अस्पताल डायरेक्ट:",
    "emer_hosp_addr": "मुंबई-आगरा राजमार्ग (NH-52) के पास, शिरपुर",
    "dir_title": "विभागीय टेलीफोन निर्देशिका (STD कोड: 02563)",
    "dir_subtitle": "नगर परिषद भवन, शिरपुर में सीधे टेलीफोन एक्सटेंशन, संबंधित अधिकारी और सेवा काउंटर।",
    "dir_std_badge": "STD: 02563 • पिन: 425405",
    "dir_col_dept": "विभाग",
    "dir_col_officer": "अधिकारी पदनाम",
    "dir_col_phone": "टेलीफोन एवं एक्सटेंशन",
    "dir_col_counter": "काउंटर",
    "dept_water": "जलापूर्ति एवं जल निकासी",
    "desig_water": "जल कार्य एवं हाइड्रोलिक अभियंता",
    "dept_pwd": "लोक निर्माण एवं सड़कें (PWD)",
    "desig_pwd": "नगर सिविल अभियंता (PWD)",
    "dept_sanitation": "ठोस अपशिष्ट एवं स्वच्छता",
    "desig_sanitation": "मुख्य स्वच्छता निरीक्षक",
    "dept_electrical": "स्ट्रीट लाइट एवं विद्युत",
    "desig_electrical": "कनिष्ठ विद्युत अभियंता",
    "dept_tax": "संपत्ति कर एवं निर्धारण",
    "desig_tax": "कर अधीक्षक",
    "dept_birth_death": "जन्म एवं मृत्यु पंजीकरण",
    "desig_birth_death": "पंजीयक (जन्म एवं मृत्यु)",
    "dept_town_planning": "नगर नियोजन एवं भवन अनुमति",
    "desig_town_planning": "नगर नियोजन अधिकारी",
    "dept_health": "स्वास्थ्य एवं महामारी नियंत्रण",
    "desig_health": "नगर स्वास्थ्य अधिकारी",
    "hq_title": "नगर परिषद मुख्यालय का पता",
    "hq_postal_label": "पूर्ण डाक पता:",
    "hq_postal_value": "नगर परिषद भवन, मेन रोड, शिवाजी चौक के पास, शिरपुर, तालुका शिरपुर, जिला धुले, महाराष्ट्र – 425405",
    "hq_ward_label": "वार्ड कार्यालय क्षेत्र:",
    "hq_ward_value": "शिरपुर एवं वरवाडे नगर परिषद सीमा (17 प्रशासनिक प्रभाग / वार्ड)",
    "hq_gps_label": "GPS निर्देशांक:",
    "hq_helpline_label": "24x7 हेल्पलाइन:",
    "hq_email_label": "आधिकारिक ईमेल:",
    "hq_hours_label": "कार्यालय समय:",
    "hq_hours_value": "सोमवार – शनिवार, सुबह 10:00 – शाम 5:45 (दूसरा व चौथा शनिवार अवकाश; 24x7 आपातकालीन नियंत्रण कक्ष सक्रिय)",
    "hq_osm_btn": "🗺️ OpenStreetMap में देखें",
    "hq_gmaps_btn": "📍 Google Maps में देखें",
    "hq_map_title": "शिरपुर-वरवाडे नगर परिषद स्थान मानचित्र",
    "officers_rti_title": "⚖️ प्रमुख नगर परिषद एवं RTI जन सूचना अधिकारी",
    "off_co_title": "मुख्य अधिकारी (अपीलीय प्राधिकारी)",
    "off_pio_title": "जन सूचना अधिकारी (PIO)",
    "off_apio_title": "सहायक PIO (विभागाध्यक्ष)",
    "special_helplines_title": "🛡️ राज्य एवं राष्ट्रीय नागरिक सहायता हेल्पलाइन",
    "hl_women": "महिला सुरक्षा हेल्पलाइन:",
    "hl_child": "चाइल्डलाइन हेल्पलाइन:",
    "hl_senior": "वरिष्ठ नागरिक सहायता:",
    "hl_disaster": "धुले आपदा नियंत्रण कक्ष:",
    "hl_cyber": "राष्ट्रीय साइबर अपराध हेल्पलाइन:",
    "btn_dept_login": "विभाग लॉगिन",
    "nav_dept_dashboard": "विभाग डैशबोर्ड",
    "nav_dept_portal_menu": "विभाग अधिकारी पोर्टल",
    "dept_login_title": "शिरपुर-वरवाडे नगर परिषद विभाग पोर्टल",
    "dept_login_badge": "विभाग अधिकारी फील्ड संचालन पोर्टल",
    "dept_login_sub": "शिकायतों के निरीक्षण, अद्यतन और समाधान हेतु अपने आवंटित नगर परिषद विभाग खाते से साइन इन करें।",
    "dept_demo_toggle": "🔑 डेमो विभाग क्रेडेंशियल (देखने व ऑटो-फिल करने के लिए क्लिक करें)",
    "dept_shared_pwd_label": "साझा डेमो पासवर्ड:",
    "dept_email_label": "विभाग अधिकारी ईमेल",
    "dept_pwd_label": "पासवर्ड",
    "dept_signin_btn": "विभाग पोर्टल में साइन इन करें",
    "dept_dash_badge": "विभाग अधिकारी संचालन केंद्र",
    "dept_officer_label": "अधिकारी:",
    "dept_kpi_assigned": "विभाग को आवंटित",
    "dept_kpi_assigned_sub": "फील्ड कार्रवाई की प्रतीक्षा",
    "dept_kpi_in_progress": "प्रगति पर (In Progress)",
    "dept_kpi_in_progress_sub": "स्थल पर निरीक्षण / मरम्मत सक्रिय",
    "dept_kpi_resolved": "हल किया गया (Resolved)",
    "dept_kpi_resolved_sub": "विभाग द्वारा पूर्ण एवं बंद",
    "dept_kpi_total": "कुल विभागीय मामले",
    "dept_kpi_total_sub": "केवल आपके विभाग से संबंधित शिकायतें",
    "dept_queue_title": "आवंटित विभागीय शिकायत सूची",
    "dept_queue_sub": "फील्ड प्रगति अपडेट करें, समाधान फोटो संलग्न करें और हल की गई शिकायतें बंद करें।",
    "dept_filter_btn": "फ़िल्टर",
    "dept_col_ref": "शिकायत क्रमांक",
    "dept_col_citizen": "नागरिक",
    "dept_col_issue": "शीर्षक, वार्ड एवं नवीनतम टिप्पणी",
    "dept_col_priority": "प्राथमिकता",
    "dept_col_status": "स्थिति",
    "dept_col_update": "फील्ड कार्रवाई",
    "dept_btn_update": "🔧 अपडेट / हल करें",
    "dept_empty_title": "इस फ़िल्टर से मेल खाती कोई शिकायत आवंटित नहीं है",
    "dept_empty_sub": "जैसे ही प्रशासक आपके विभाग को कोई शिकायत आवंटित करेंगे, वह तुरंत यहां दिखाई देगी।",
    "dept_modal_title": "🔧 विभागीय फील्ड निरीक्षण एवं स्थिति अपडेट",
    "dept_status_label": "स्थिति अपडेट करें",
    "dept_remarks_label": "फील्ड निरीक्षण / समाधान टिप्पणी",
    "dept_photo_label": "फील्ड समाधान फोटो अपलोड करें (वैकल्पिक)",
    "dept_photo_help": "स्वीकृत प्रारूप: JPG, JPEG, PNG (अधिकतम 5 MB)। प्रशासक और नागरिक दोनों देख सकेंगे।",
    "btn_cancel": "रद्द करें",
    "dept_submit_btn": "✓ फील्ड अपडेट सबमिट करें",
    "admin_latest_dept_remark": "विभाग टिप्पणी:"
  }
};

/**
 * Get active language from localStorage/cookie or fallback to default 'en'
 */
function getCurrentLanguage() {
  try {
    const saved = localStorage.getItem('shirpur_pref_lang') || localStorage.getItem('portal_lang');
    if (saved === 'hi') return 'hi';
  } catch (e) {}
  return 'en';
}

/**
 * Set and apply the active language ('en' or 'hi')
 */
function setLanguage(lang) {
  if (lang !== 'hi') {
    lang = 'en';
  }
  try {
    localStorage.setItem('shirpur_pref_lang', lang);
    localStorage.setItem('portal_lang', lang);
    document.cookie = 'preferred_lang=' + lang + ';path=/;max-age=' + (60 * 60 * 24 * 365);
  } catch (e) {}

  document.documentElement.setAttribute('lang', lang);

  // Apply devanagari font rules when Hindi is selected
  if (lang === 'hi') {
    document.body.classList.add('devanagari-active');
  } else {
    document.body.classList.remove('devanagari-active');
  }

  // Update UI texts across DOM
  applyTranslations(lang);

  // Update active state in language selector buttons
  updateLanguageButtons(lang);
}

// Attach globally
window.setLanguage = setLanguage;
window.getCurrentLanguage = getCurrentLanguage;

/**
 * Apply translation dictionary to elements marked with data-i18n
 */
function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS['en'];

  // Text content
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(function (el) {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Placeholder attributes
  const inputs = document.querySelectorAll('[data-i18n-placeholder]');
  inputs.forEach(function (el) {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  // Title attributes
  const titled = document.querySelectorAll('[data-i18n-title]');
  titled.forEach(function (el) {
    const key = el.getAttribute('data-i18n-title');
    if (dict[key]) {
      el.setAttribute('title', dict[key]);
    }
  });

  // Category dropdown dynamic labels if present
  const categorySelect = document.getElementById('category');
  if (categorySelect) {
    const categoryTranslations = {
      en: {
        'Road damage and potholes': 'Road damage and potholes',
        'Water supply problems': 'Water supply problems',
        'Drainage and sewage': 'Drainage and sewage',
        'Garbage collection and sanitation': 'Garbage collection and sanitation',
        'Streetlight problems': 'Streetlight problems',
        'Public infrastructure damage': 'Public infrastructure damage',
        'Public park and public property issues': 'Public park and public property issues',
        'Other municipal issues': 'Other municipal issues'
      },
      hi: {
        'Road damage and potholes': 'सड़क क्षति एवं गड्ढे (Road damage & potholes)',
        'Water supply problems': 'पेयजल आपूर्ति समस्याएं (Water supply problems)',
        'Drainage and sewage': 'नाली एवं सीवरेज निकासी (Drainage and sewage)',
        'Garbage collection and sanitation': 'कचरा एवं स्वच्छता (Garbage & sanitation)',
        'Streetlight problems': 'स्ट्रीटलाइट समस्या (Streetlight problems)',
        'Public infrastructure damage': 'सार्वजनिक बुनियादी ढांचा क्षति (Public infrastructure)',
        'Public park and public property issues': 'पार्क एवं सार्वजनिक संपत्ति (Public parks & property)',
        'Other municipal issues': 'अन्य नगर परिषद समस्याएं (Other municipal issues)'
      }
    };

    const catDict = categoryTranslations[lang] || categoryTranslations['en'];
    Array.from(categorySelect.options).forEach(opt => {
      if (opt.value && catDict[opt.value]) {
        opt.textContent = catDict[opt.value];
      }
    });
  }

  // Priority dropdown dynamic labels if present
  const prioritySelect = document.getElementById('priority');
  if (prioritySelect) {
    const priorityTranslations = {
      en: { 'Low': 'Low', 'Medium': 'Medium', 'High': 'High', 'Urgent': 'Urgent' },
      hi: { 'Low': 'निम्न (Low)', 'Medium': 'मध्यम (Medium)', 'High': 'उच्च (High)', 'Urgent': 'अति-आवश्यक (Urgent - त्वरित कार्रवाई)' }
    };
    const priDict = priorityTranslations[lang] || priorityTranslations['en'];
    Array.from(prioritySelect.options).forEach(opt => {
      if (opt.value && priDict[opt.value]) {
        opt.textContent = priDict[opt.value];
      }
    });
  }

  // Dispatch custom event for any page-specific listeners
  window.dispatchEvent(new CustomEvent('portalLanguageChanged', { detail: { lang: lang } }));
}

/**
 * Update active button states in navigation bar
 */
function updateLanguageButtons(lang) {
  const btns = document.querySelectorAll('.lang-btn');
  btns.forEach(b => {
    if (b.getAttribute('data-lang') === lang) {
      b.classList.add('active');
    } else {
      b.classList.remove('active');
    }
  });
}

/**
 * Switch tabs in the Multilingual Civic Section on homepage
 */
function switchLangSectionTab(tabId) {
  const englishCard = document.getElementById('englishSectionCard');
  const hindiCard = document.getElementById('hindiSectionCard');
  const tabBtns = document.querySelectorAll('.lang-tab-btn');

  tabBtns.forEach(b => b.classList.remove('active'));

  const activeBtn = document.querySelector(`.lang-tab-btn[data-target="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  if (tabId === 'english' || tabId === 'en') {
    if (englishCard) englishCard.style.display = 'block';
    if (hindiCard) hindiCard.style.display = 'none';
  } else if (tabId === 'hindi' || tabId === 'hi') {
    if (englishCard) englishCard.style.display = 'none';
    if (hindiCard) hindiCard.style.display = 'block';
  } else {
    // Both
    if (englishCard) englishCard.style.display = 'block';
    if (hindiCard) hindiCard.style.display = 'block';
  }
}

// Auto-initialize on DOM ready
document.addEventListener('DOMContentLoaded', function () {
  const currentLang = getCurrentLanguage();
  setLanguage(currentLang);
});
