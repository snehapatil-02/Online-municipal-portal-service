/**
 * Smart City Connect: Multilingual Engine (English, मराठी, हिंदी)
 * Provides seamless in-browser translation, reactive UI updates,
 * and state persistence for citizen comfort and civic accessibility.
 */

const TRANSLATIONS = {
  en: {
    // Brand & Header
    "brand_title": "Shirpur Warwade Municipal Council",
    "brand_subtitle": "Dist. Dhule, Maharashtra",
    "nav_home": "Home",
    "nav_about": "About",
    "nav_services": "Services",
    "nav_how_it_works": "How It Works",
    "nav_contact": "Contact",
    "nav_corp": "Corporation",
    "nav_admin": "Administration",
    "nav_citizen": "Citizen",
    "nav_dashboard": "Dashboard",
    "nav_my_complaints": "My Complaints",
    "nav_submit_request": "Submit Request",
    "nav_admin_dashboard": "Admin Dashboard",
    "nav_manage_complaints": "Manage Complaints",
    "nav_departments": "Departments",
    "nav_sign_out": "Sign Out",
    "nav_login": "Citizen Login",
    "nav_register": "Register",
    "nav_admin_portal": "Admin Portal",
    "nav_notifications": "Notifications",

    // Hero Section & Slides (Exact match to sample frontend)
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

    // Live Ticker
    "ticker_badge_label": "LIVE UPDATES",
    "ticker_text_1": "Regarding Public Awareness and Stakeholder Consultation for Civic Development 2026 — Shirpur Warwade Municipal Council.",
    "ticker_text_2": "Shirpur Warwade Municipal Council: 24x7 Online Citizen Grievance Redressal and Urban Civic Services Active.",
    "ticker_text_3": "Civic Emergency Control Room: 02563-255013 | Toll-Free Helpline: 1800-233-5013",

    "hero_badge": "🌟 MUNICIPAL CIVIC GOVERNANCE PORTAL",
    "hero_title": "Transparent & Accountable Governance",
    "hero_desc": "Empowering citizens to report civic grievances, track resolutions in real-time, and partner with local municipal departments for cleaner, safer, and better-governed urban neighborhoods.",
    "btn_register_citizen": "🚀 Register as Citizen",
    "btn_citizen_signin": "🔑 Citizen Sign In",
    "btn_admin_portal": "🏛️ Municipal Admin Portal",
    "btn_submit_complaint": "📝 Submit New Complaint",
    "btn_view_dashboard": "📊 View Citizen Dashboard",
    "btn_admin_dashboard": "💼 Go to Admin Dashboard",
    "stat_total_complaints": "Civic Complaints Logged",
    "stat_resolved_complaints": "Resolved & Closed",
    "stat_active_departments": "Active Municipal Depts",

    // 4-Step Lifecycle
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

    // Multilingual Civic Section
    "lang_section_badge": "🌐 MULTILINGUAL CIVIC ASSISTANCE",
    "lang_section_title": "Citizen Support in Your Preferred Language",
    "lang_section_desc": "We are dedicated to citizen comfort. Choose between Marathi and Hindi for convenient, respectful, and crystal-clear civic interaction.",
    "tab_marathi": "🚩 मराठी नागरी विभाग",
    "tab_hindi": "🚩 हिंदी नागरिक अनुभाग",
    "tab_both": "🌐 दोन्ही भाषा पहा / View Both",

    // Marathi Card Specifics
    "marathi_card_badge": "महाराष्ट्र शासन व महानगरपालिका नागरी सेवा",
    "marathi_card_title": "नागरिक सुलभता व मराठी भाषा सहाय्य कक्ष",
    "marathi_card_intro": "आपल्या सोयीसाठी आणि सुलभतेसाठी स्मार्ट सिटी कनेक्ट पोर्टल आता संपूर्ण मराठीत उपलब्ध आहे. आपल्या वॉर्डातील किंवा परिसरातील रस्ते, पाणीपुरवठा, स्वच्छता, सांडपाणी, पथदिवे यांसारख्या कोणत्याही समस्येचे घरबसल्या थेट निवारण करा.",
    "marathi_f1_title": "जलद तक्रार नोंदणी",
    "marathi_f1_desc": "कोणत्याही कागदपत्रांशिवाय अवघ्या २ मिनिटांत फोटो, पत्ता आणि समस्येचे स्वरूप जोडून तक्रार नोंदवा.",
    "marathi_f2_title": "थेट स्थिती ट्रॅकिंग (Live Status)",
    "marathi_f2_desc": "तक्रार कोणत्या विभागात प्रलंबित आहे, कोणता अधिकारी काम करत आहे याची संपूर्ण माहिती २४x७ ऑनलाइन पहा.",
    "marathi_f3_title": "नागरी हेल्पलाईन व संपर्क",
    "marathi_f3_desc": "शिरपूर वरवाडे नगरपरिषद नियंत्रण कक्ष ०२५६३-२५५०१३ आणि टोल-फ्री १८००-२३३-५०१३ सतत आपल्या सेवेत हजर.",
    "btn_switch_marathi": "मराठीत पोर्टल वापरा (Switch to Marathi)",
    "btn_marathi_lodge": "📝 नवी तक्रार नोंदवा",

    // Hindi Card Specifics
    "hindi_card_badge": "नगर निगम नागरिक सेवा एवं शिकायत निवारण",
    "hindi_card_title": "नागरिक सुविधा एवं हिंदी भाषा सहायता केंद्र",
    "hindi_card_intro": "सभी नागरिकों की सहूलियत और आराम के लिए स्मार्ट सिटी कनेक्ट पोर्टल पूर्ण हिंदी भाषा में उपलब्ध है। आपके मोहल्ले या सेक्टर की सड़क मरम्मत, पेयजल, स्ट्रीटलाइट, सीवरेज अथवा कचरा प्रबंधन की समस्याओं का त्वरित और पारदर्शी समाधान पाएं।",
    "hindi_f1_title": "सरल ऑनलाइन शिकायत",
    "hindi_f1_desc": "बिना किसी कतार या कार्यालय गए, फोटो और सही पते के साथ मात्र 2 मिनट में अपनी शिकायत ऑनलाइन दर्ज करें।",
    "hindi_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "hindi_f2_desc": "अपनी शिकायत की वास्तविक प्रगति, संबंधित विभाग और क्षेत्रीय अधिकारी की जांच रिपोर्ट कभी भी ऑनलाइन देखें।",
    "hindi_f3_title": "24x7 हेल्पलाइन व सहायता",
    "hindi_f3_desc": "शिरपुर वरवाडे नगरपरिषद नियंत्रण कक्ष 02563-255013 और टोल-फ्री 1800-233-5013 सदैव आपके सहयोग हेतु तत्पर।",
    "btn_switch_hindi": "हिंदी में पोर्टल देखें (Switch to Hindi)",
    "btn_hindi_lodge": "📝 नई शिकायत दर्ज करें",

    // Service Categories
    "services_eyebrow": "Service Catalog",
    "services_title": "What Can You Report?",
    "services_desc": "Comprehensive coverage of urban services managed by your local Municipal Corporation.",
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

    // Capabilities Section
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

    // Benefits Section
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

    // Submit Complaint Page
    "submit_heading": "Submit Municipal Service Request / Complaint",
    "submit_subheading": "Fill in the details below to report an issue to your municipal corporation",
    "label_title": "Complaint Title",
    "placeholder_title": "e.g. Deep pothole damaging vehicles on Main St",
    "help_title": "Provide a concise, descriptive title (minimum 5 characters)",
    "label_category": "Municipal Category",
    "select_category": "-- Select Municipal Category --",
    "help_category": "Automatically routes to the appropriate municipal department",
    "label_priority": "Priority Level",
    "help_priority": "Select 'Urgent' for immediate public safety hazards",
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

    // Statuses
    "status_submitted": "Submitted",
    "status_assigned": "Assigned",
    "status_in_progress": "In Progress",
    "status_resolved": "Resolved",

    // Priorities
    "priority_low": "Low",
    "priority_medium": "Medium",
    "priority_high": "High",
    "priority_urgent": "Urgent",

    // Footer
    "footer_about_title": "Smart City Connect",
    "footer_about_text": "A centralized digital municipal service request and complaint management platform designed to foster civic participation, streamline municipal workflows, and promote transparency.",
    "footer_division": "🏛️ Municipal Corporation Civic Operations Division",
    "footer_services_title": "Citizen Services",
    "footer_link_submit": "Submit New Complaint",
    "footer_link_track": "Track Service Request",
    "footer_link_catalog": "Municipal Service Catalog",
    "footer_link_lifecycle": "Resolution Lifecycle",
    "footer_admin_title": "Administration & Project",
    "footer_link_admin": "Municipal Admin Login",
    "footer_link_about": "About the Platform",
    "footer_link_contact": "Department Directory",
    "footer_link_download": "📥 Download Project ZIP",
    "footer_help_title": "नागरी मदत व हेल्पलाईन",
    "footer_tollfree": "📞 Civic Phone: 02563-255013 | Toll-Free: 1800-233-5013",
    "footer_email": "✉️ Email: contact@shirpurmc.gov.in",
    "footer_available": "Police: 112 / 02563-255033 | Fire: 101 / 02563-255022",
    "footer_copyright": "Shirpur Warwade Municipal Council — Citizen Service & Grievance Portal. All rights reserved."
  },

  mr: {
    // Brand & Header (Marathi)
    "brand_title": "शिरपूर वरवाडे नगरपरिषद",
    "brand_subtitle": "धुळे जिल्हा • महाराष्ट्र शासन",
    "nav_home": "मुख्यपृष्ठ",
    "nav_about": "माहिती",
    "nav_services": "नागरी सेवा",
    "nav_how_it_works": "कार्यप्रणाली",
    "nav_contact": "संपर्क",
    "nav_corp": "नगरपरिषद",
    "nav_admin": "प्रशासन",
    "nav_citizen": "नागरिक",
    "nav_dashboard": "डॅशबोर्ड",
    "nav_my_complaints": "माझ्या तक्रारी",
    "nav_submit_request": "तक्रार नोंदवा",
    "nav_admin_dashboard": "प्रशासन डॅशबोर्ड",
    "nav_manage_complaints": "तक्रार व्यवस्थापन",
    "nav_departments": "महानगरपालिका विभाग",
    "nav_sign_out": "बाहेर पडा (Sign Out)",
    "nav_login": "नागरिक लॉगिन",
    "nav_register": "नोंदणी करा",
    "nav_admin_portal": "प्रशासक पोर्टल",
    "nav_notifications": "सूचना (Notifications)",

    // Hero Section & Slides (Marathi)
    "hero_title_1": "पारदर्शक आणि उत्तरदायी नागरी प्रशासन",
    "hero_desc_1": "माहितीचा अधिकार (RTI), ठराव, अंदाजपत्रक आणि लेखापरीक्षण अहवाल — सर्व शिरपूरकरांसाठी सहज उपलब्ध.",
    "hero_btn_rti": "माहितीचा अधिकार (RTI) →",
    "hero_btn_budget": "अंदाजपत्रक अहवाल",
    "hero_title_2": "स्वच्छ, सुंदर व हरित शिरपूर",
    "hero_desc_2": "शिरपूर वरवाडे नगरपरिषद आणि सुजाण नागरिकांच्या सहकार्याने १००% कचरा संकलन व स्वच्छ शहर मोहीम.",
    "hero_btn_sanitation": "स्वच्छता तक्रार नोंदवा →",
    "hero_btn_catalog": "नागरी सेवा सूची",
    "hero_title_3": "२४x७ डिजिटल नागरी तक्रार निवारण",
    "hero_desc_3": "रस्ते, खड्डे, पाणीपुरवठा व पथदिवे यांच्या समस्या फोटोसह नोंदवा व थेट प्रगती तपासा.",
    "hero_btn_track": "तक्रार स्थिती तपासा →",
    "hero_btn_emergency": "आपत्कालीन हेल्पलाईन",

    // Live Ticker (Marathi)
    "ticker_badge_label": "ताजे अपडेट्स",
    "ticker_text_1": "शिरपूर वरवाडे नगरपरिषद: नागरी विकास व लोकसहभाग जनजागृती मोहीम २०२६ सुरू.",
    "ticker_text_2": "शिरपूर वरवाडे नगरपरिषद: स्वच्छ व सुंदर शहर मोहीम अंतर्गत ऑनलाइन तक्रार निवारण सेवा २४x७ सुरू.",
    "ticker_text_3": "आपत्कालीन नागरी नियंत्रण कक्ष: ०२५६३-२२२१०० | टोल-फ्री क्रमांक: १८००-स्मार्ट-सिटी",

    "hero_badge": "🌟 नगरपरिषद नागरी सेवा व तक्रार निवारण पोर्टल",
    "hero_title": "पारदर्शक आणि उत्तरदायी नागरी प्रशासन",
    "hero_desc": "आपल्या परिसरातील नागरी समस्यांची सहज नोंदणी करा, थेट स्थिती तपासा आणि आपल्या शहराला स्वच्छ, सुरक्षित व सुंदर बनवण्यासाठी नगरपरिषदेसोबत सहकार्य करा.",
    "btn_register_citizen": "🚀 नागरिक म्हणून नोंदणी करा",
    "btn_citizen_signin": "🔑 नागरिक लॉगिन",
    "btn_admin_portal": "🏛️ नगरपरिषद प्रशासन",
    "btn_submit_complaint": "📝 नवीन तक्रार नोंदवा",
    "btn_view_dashboard": "📊 नागरिक डॅशबोर्ड पहा",
    "btn_admin_dashboard": "💼 प्रशासन डॅशबोर्ड उघडा",
    "stat_total_complaints": "एकूण नोंदवलेल्या तक्रारी",
    "stat_resolved_complaints": "यशस्वी निवारण झालेल्या",
    "stat_active_departments": "कार्यरत महापालिका विभाग",

    // 4-Step Lifecycle
    "workflow_eyebrow": "पारदर्शक कार्यप्रणाली",
    "workflow_title": "तक्रार निवारणाची ४-टप्प्यांची प्रक्रिया",
    "workflow_desc": "प्रत्येक तक्रार नोंदणीपासून ते प्रत्यक्ष प्रत्यक्ष कामाच्या पूर्ततेपर्यंत पारदर्शक आणि वेळेवर तपासली जाते.",
    "step1_title": "१. नोंदवली (Submitted)",
    "step1_desc": "नागरिक फोटो, अचूक पत्ता आणि श्रेणीसह तक्रार नोंदवतात. त्वरित युनिक ट्रॅकिंग क्रमांक मिळतो.",
    "step2_title": "२. नियुक्त (Assigned)",
    "step2_desc": "मध्यवर्ती प्रशासन तक्रारीची पाहणी करून संबंधित विभागाकडे (रस्ते, पाणी, स्वच्छता, विद्युत) वर्ग करते.",
    "step3_title": "३. प्रगतीपथावर (In Progress)",
    "step3_desc": "फील्ड टीम घटनास्थळी प्रत्यक्ष काम सुरू करते आणि पोर्टलवर कामाचे लाइव्ह अपडेट्स नोंदवते.",
    "step4_title": "४. निवारण झाले (Resolved)",
    "step4_desc": "काम पूर्ण झाल्याची खात्री करून तक्रार बंद केली जाते व नागरिकाला त्वरित समाप्तीची सूचना मिळते.",

    // Multilingual Civic Section
    "lang_section_badge": "🌐 बहुभाषिक नागरी सहाय्य कक्ष",
    "lang_section_title": "आपल्या मातृभाषेत नागरी सेवा व तक्रार निवारण",
    "lang_section_desc": "सर्व नागरिकांच्या सोयीसाठी आणि आरामासाठी हे पोर्टल संपूर्ण मराठी व हिंदी भाषेत उपलब्ध आहे. आपल्या आवडीची भाषा निवडा.",
    "tab_marathi": "🚩 मराठी नागरी विभाग",
    "tab_hindi": "🚩 हिंदी नागरिक अनुभाग",
    "tab_both": "🌐 दोन्ही भाषा पहा / View Both",

    // Marathi Card Specifics
    "marathi_card_badge": "महाराष्ट्र शासन व महानगरपालिका नागरी सेवा",
    "marathi_card_title": "नागरिक सुलभता व मराठी भाषा सहाय्य कक्ष",
    "marathi_card_intro": "आपल्या सोयीसाठी आणि सुलभतेसाठी स्मार्ट सिटी कनेक्ट पोर्टल आता संपूर्ण मराठीत उपलब्ध आहे. आपल्या वॉर्डातील किंवा परिसरातील रस्ते, पाणीपुरवठा, स्वच्छता, सांडपाणी, पथदिवे यांसारख्या कोणत्याही समस्येचे घरबसल्या थेट निवारण करा.",
    "marathi_f1_title": "जलद तक्रार नोंदणी",
    "marathi_f1_desc": "कोणत्याही कागदपत्रांशिवाय अवघ्या २ मिनिटांत फोटो, पत्ता आणि समस्येचे स्वरूप जोडून तक्रार नोंदवा.",
    "marathi_f2_title": "थेट स्थिती ट्रॅकिंग (Live Status)",
    "marathi_f2_desc": "तक्रार कोणत्या विभागात प्रलंबित आहे, कोणता अधिकारी काम करत आहे याची संपूर्ण माहिती २४x७ ऑनलाइन पहा.",
    "marathi_f3_title": "नागरी हेल्पलाईन व संपर्क",
    "marathi_f3_desc": "महानगरपालिका टोल-फ्री क्रमांक १८००-स्मार्ट-सिटी आणि वॉर्ड नियंत्रण कक्ष सतत आपल्या सेवेत हजर.",
    "btn_switch_marathi": "मराठीत पोर्टल वापरा (Active in Marathi)",
    "btn_marathi_lodge": "📝 नवी तक्रार नोंदवा",

    // Hindi Card Specifics
    "hindi_card_badge": "नगर निगम नागरिक सेवा एवं शिकायत निवारण",
    "hindi_card_title": "नागरिक सुविधा एवं हिंदी भाषा सहायता केंद्र",
    "hindi_card_intro": "सभी नागरिकों की सहूलियत और आराम के लिए स्मार्ट सिटी कनेक्ट पोर्टल पूर्ण हिंदी भाषा में उपलब्ध है। आपके मोहल्ले या सेक्टर की सड़क मरम्मत, पेयजल, स्ट्रीटलाइट, सीवरेज अथवा कचरा प्रबंधन की समस्याओं का त्वरित और पारदर्शी समाधान पाएं।",
    "hindi_f1_title": "सरल ऑनलाइन शिकायत",
    "hindi_f1_desc": "बिना किसी कतार या कार्यालय गए, फोटो और सही पते के साथ मात्र 2 मिनट में अपनी शिकायत ऑनलाइन दर्ज करें।",
    "hindi_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "hindi_f2_desc": "अपनी शिकायत की वास्तविक प्रगति, संबंधित विभाग और क्षेत्रीय अधिकारी की जांच रिपोर्ट कभी भी ऑनलाइन देखें।",
    "hindi_f3_title": "24x7 हेल्पलाइन व सहायता",
    "hindi_f3_desc": "नगर निगम टोल-फ्री हेल्पलाइन 1800-SMART-CITY और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।",
    "btn_switch_hindi": "हिंदी में पोर्टल देखें (Switch to Hindi)",
    "btn_hindi_lodge": "📝 नई शिकायत दर्ज करें",

    // Service Categories
    "services_eyebrow": "नागरी सेवा सूची",
    "services_title": "आपण कोणत्या समस्यांची तक्रार करू शकता?",
    "services_desc": "आपल्या स्थानिक महानगरपालिकेकडून पुरवल्या जाणाऱ्या सर्व प्रमुख नागरी सेवांचे कव्हरेज.",
    "cat_roads_title": "रस्ते आणि खड्डे समस्या",
    "cat_roads_desc": "धोकादायक खड्डे, उखडलेले डांबरी रस्ते, तुटलेले दुभाजक आणि गतिरोधक दुरुस्तीची तक्रार करा.",
    "cat_water_title": "पाणीपुरवठा तक्रारी",
    "cat_water_desc": "पिण्याच्या पाण्याची पाईपलाईन गळती, दूषित पाणी, कमी दाबाचा पुरवठा आणि व्हॉल्व्ह बिघाड नोंदवा.",
    "cat_garbage_title": "कचरा आणि स्वच्छता व्यवस्थापन",
    "cat_garbage_desc": "तुंबलेल्या कचराकुंड्या, रस्त्यावरील कचऱ्याचे ढीग, कचरागाडी न येणे आणि मृत जनावरे हटवण्याची तक्रार करा.",
    "cat_drainage_title": "सांडपाणी व गटारे",
    "cat_drainage_desc": "तुंबलेली मलनिःसारण वाहिनी, उघडी मॅनहोल्स आणि रस्त्यावर पाणी साचण्याची समस्या नोंदवा.",
    "cat_lights_title": "पथदिवे (स्ट्रीटलाइट) बिघाड",
    "cat_lights_desc": "बंद पथदिवे, लुकलुकणारे दिवे, तुटलेले खांब आणि उघड्या विजेच्या तारांची तात्काळ तक्रार करा.",
    "cat_parks_title": "उद्याने व सार्वजनिक मालमत्ता",
    "cat_parks_desc": "सार्वजनिक बागांमधील तुटलेले झोपाळे, धोकादायक झाडांच्या फांद्या आणि तुटलेले बाकडी नोंदवा.",

    // Capabilities Section
    "caps_eyebrow": "पोर्टलची मुख्य वैशिष्ट्ये",
    "caps_title": "उत्तरदायी आणि पारदर्शक महापालिका सेवेसाठी",
    "cap1_title": "फोटो पुरावा जोडण्याची सुविधा",
    "cap1_desc": "समस्येचा प्रत्यक्ष फोटो अपलोड करा, ज्यामुळे फील्ड कर्मचाऱ्यांना जागेवर पोहोचून काम करणे सोपे होते.",
    "cap2_title": "थेट (Real-Time) स्टेटस ट्रॅकिंग",
    "cap2_desc": "कार्यालयात खेटे न मारता आपल्या तक्रार क्रमांकाद्वारे घरबसल्या कधीही प्रगती तपासा.",
    "cap3_title": "केंद्रीकृत प्रशासन व देखरेख",
    "cap3_desc": "वरिष्ठ अधिकारी तक्रारींचे प्राधान्य ठरवून त्वरित संबंधित पथकांना कामास लावतात.",
    "cap4_title": "त्वरित इन-ॲप सूचना",
    "cap4_desc": "तक्रारीची स्थिती बदलताच किंवा अधिकाऱ्यांनी टिप्पणी करताच नागरिकास त्वरित सूचना मिळते.",

    // Benefits Section
    "benefits_citizen_title": "👥 नागरिकांसाठी फायदे",
    "b_c1": "✔️ कागदपत्रांशिवाय: कार्यालयात जाण्याची किंवा अर्ज भरण्याची कोणतीही गरज नाही.",
    "b_c2": "✔️ पारदर्शक ट्रॅकिंग: कोणती शाखा आणि कोणता अधिकारी काम करत आहे हे स्पष्ट दिसते.",
    "b_c3": "✔️ फोटो पडताळणी: समस्येचा अचूक फोटो जोडून जलद कारवाई मिळवा.",
    "b_c4": "✔️ सुरक्षितता व गोपनीयता: आपली वैयक्तिक माहिती व तक्रारी पूर्ण सुरक्षित राहतात.",

    "benefits_admin_title": "🏛️ महापालिका प्रशासनासाठी फायदे",
    "b_a1": "✔️ थेट विभाग वाटप: रस्ते, पाणी, स्वच्छता आणि विद्युत विभागांना त्वरित तक्रारी वर्ग करा.",
    "b_a2": "✔️ प्राधान्यक्रम नियंत्रण: तातडीच्या सार्वजनिक धोक्यांना सर्वोच्च प्राधान्य देऊन काम करा.",
    "b_a3": "✔️ कायमस्वरूपी ऑडिट लॉग: कामाचा प्रत्येक टप्पा आणि वेळेची नोंद सुरक्षित ठेवली जाते.",
    "b_a4": "✔️ विश्लेषण आणि आकडेवारी: प्रलंबित आणि पूर्ण कामांचे थेट चार्ट्स व अहवाल मिळतात.",

    // Submit Complaint Page
    "submit_heading": "महानगरपालिका नागरी तक्रार / सेवा मागणी नोंदवा",
    "submit_subheading": "आपल्या तक्रारीचे निवारण करण्यासाठी खालील माहिती भरा",
    "label_title": "तक्रारीचे शीर्षक",
    "placeholder_title": "उदा. मुख्य रस्त्यावर पडलेला खोल खड्डा",
    "help_title": "समस्येचे संक्षिप्त व स्पष्ट शीर्षक द्या (किमान ५ अक्षरे)",
    "label_category": "महापालिका वर्गवारी / विभाग",
    "select_category": "-- महापालिका वर्गवारी निवडा --",
    "help_category": "तक्रार योग्य त्या महापालिका विभागाकडे आपोआप वर्ग केली जाते",
    "label_priority": "प्राधान्यता पातळी",
    "help_priority": "तातडीच्या सार्वजनिक सुरक्षेच्या धोक्यांसाठी 'तातडीचे (Urgent)' निवडा",
    "label_location": "अचूक पत्ता / रस्ता",
    "placeholder_location": "उदा. सेक्टर १४, क्रॉसरोड ३",
    "help_location": "रस्त्याचे नाव, क्रॉसरोड किंवा परिसराचे नाव",
    "label_landmark": "जवळची महत्त्वाची खूण (Landmark)",
    "placeholder_landmark": "उदा. सिटी हॉस्पिटल समोर / मेट्रो गेट २",
    "help_landmark": "तपासणी पथकाला घटनास्थळ शोधणे सोपे जाते",
    "label_description": "तपशीलवार वर्णन",
    "placeholder_description": "समस्या, तीव्रता, कालावधी आणि इतर आवश्यक माहिती येथे लिहा...",
    "help_description": "कृपया सविस्तर माहिती द्या (किमान १५ अक्षरे). अचूक माहितीमुळे जलद निवारण होते.",
    "label_photo": "फोटो किंवा पुरावा जोडा (पर्यायी)",
    "help_photo": "स्वीकार्य फॉरमॅट: JPG, JPEG, PNG. कमाल आकार: ५ MB. फोटोमुळे पडताळणी जलद होते.",
    "btn_clear_form": "फॉर्म साफ करा",
    "btn_submit_grievance": "महानगरपालिकेकडे तक्रार सादर करा",

    // Statuses
    "status_submitted": "नोंदवले (Submitted)",
    "status_assigned": "नियुक्त (Assigned)",
    "status_in_progress": "प्रगतीपथावर (In Progress)",
    "status_resolved": "निवारण झाले (Resolved)",

    // Priorities
    "priority_low": "कमी (Low)",
    "priority_medium": "मध्यम (Medium)",
    "priority_high": "उच्च (High)",
    "priority_urgent": "तातडीचे (Urgent)",

    // Footer
    "footer_about_title": "स्मार्ट सिटी कनेक्ट",
    "footer_about_text": "नागरिकांच्या सक्रिय सहभागासाठी, पारदर्शकतेसाठी आणि जलद नागरी सेवांसाठी तयार केलेले आधुनिक डिजिटल महापालिका पोर्टल.",
    "footer_division": "🏛️ महानगरपालिका नागरी सेवा व जनसंपर्क विभाग",
    "footer_services_title": "नागरिक सेवा",
    "footer_link_submit": "नवीन तक्रार नोंदवा",
    "footer_link_track": "तक्रारीची स्थिती तपासा",
    "footer_link_catalog": "नागरी सेवा सूची",
    "footer_link_lifecycle": "निवारण कार्यप्रणाली",
    "footer_admin_title": "प्रशासन व प्रकल्प",
    "footer_link_admin": "महानगरपालिका प्रशासक लॉगिन",
    "footer_link_about": "पोर्टलबद्दल माहिती",
    "footer_link_contact": "विभाग संपर्क निर्देशिका",
    "footer_link_download": "📥 प्रकल्प झिप (ZIP) डाउनलोड करा",
    "footer_help_title": "हेल्पलाईन व नागरी मदत",
    "footer_tollfree": "📞 नागरी टोल-फ्री: १८००-स्मार्ट-सिटी",
    "footer_email": "✉️ ई-मेल: support@smartcity.gov",
    "footer_available": "नागरी आपत्कालीन सेवांसाठी २४x७ उपलब्ध.",
    "footer_copyright": "स्मार्ट सिटी कनेक्ट — महानगरपालिका सेवा व तक्रार निवारण पोर्टल. सर्व हक्क राखीव."
  },

  hi: {
    // Brand & Header (Hindi)
    "brand_title": "शिरपुर वरवाडे नगरपरिषद",
    "brand_subtitle": "धुले जिला • महाराष्ट्र शासन",
    "nav_home": "होम (मुख्य)",
    "nav_about": "हमारे बारे में",
    "nav_services": "नागरिक सेवाएं",
    "nav_how_it_works": "कार्यप्रणाली",
    "nav_contact": "संपर्क",
    "nav_corp": "नगरपरिषद",
    "nav_admin": "प्रशासन",
    "nav_citizen": "नागरिक",
    "nav_dashboard": "डैशबोर्ड",
    "nav_my_complaints": "मेरी शिकायतें",
    "nav_submit_request": "शिकायत दर्ज करें",
    "nav_admin_dashboard": "प्रशासन डैशबोर्ड",
    "nav_manage_complaints": "शिकायत प्रबंधन",
    "nav_departments": "विभाग सूची",
    "nav_sign_out": "लॉग आउट (Sign Out)",
    "nav_login": "नागरिक लॉगिन",
    "nav_register": "पंजीकरण करें",
    "nav_admin_portal": "प्रशासक पोर्टल",
    "nav_notifications": "सूचनाएं (Notifications)",

    // Hero Section & Slides (Hindi)
    "hero_title_1": "पारदर्शी एवं जवाबदेह नागरिक प्रशासन",
    "hero_desc_1": "सूचना का अधिकार (RTI), प्रस्ताव, बजट और ऑडिट रिपोर्ट — सभी शिरपुर के नागरिकों के लिए ऑनलाइन उपलब्ध।",
    "hero_btn_rti": "RTI जानकारी देखें →",
    "hero_btn_budget": "बजट रिपोर्ट",
    "hero_title_2": "स्वच्छ, हरित एवं स्मार्ट शिरपुर",
    "hero_desc_2": "शिरपुर वरवाडे के नागरिकों के सहयोग से कचरा-मुक्त क्षेत्र और त्वरित सार्वजनिक सेवाओं का संकल्प।",
    "hero_btn_sanitation": "स्वच्छता शिकायत दर्ज करें →",
    "hero_btn_catalog": "नागरिक सेवा कैटलॉग",
    "hero_title_3": "24x7 डिजिटल नागरिक शिकायत निवारण",
    "hero_desc_3": "सड़क, गड्ढा, जलापूर्ति और स्ट्रीटलाइट की शिकायत फोटो सहित दर्ज करें और लाइव स्थिति देखें।",
    "hero_btn_track": "शिकायत स्थिति जांचें →",
    "hero_btn_emergency": "आपातकालीन हेल्पलाइन",

    // Live Ticker (Hindi)
    "ticker_badge_label": "ताज़ा अपडेट्स",
    "ticker_text_1": "शिरपुर वरवाडे नगरपरिषद: नागरिक विकास एवं जनसहभागिता अभियान 2026 जारी।",
    "ticker_text_2": "शिरपुर वरवाडे नगरपरिषद: स्वच्छ व सुंदर शहर अभियान अंतर्गत ऑनलाइन शिकायत निवारण सेवा 24x7 सक्रिय।",
    "ticker_text_3": "आपातकालीन नियंत्रण कक्ष: 02563-222100 | टोल-फ्री नंबर: 1800-SMART-CITY",

    "hero_badge": "🌟 नगरपरिषद नागरिक सेवा एवं शिकायत निवारण पोर्टल",
    "hero_title": "पारदर्शी एवं जवाबदेह नागरिक प्रशासन",
    "hero_desc": "अपने शहर की समस्याओं की ऑनलाइन शिकायत दर्ज करें, वास्तविक समय में निवारण प्रगति देखें और अपने नगर को स्वच्छ व सुरक्षित बनाने में नगरपरिषद का सहयोग करें।",
    "btn_register_citizen": "🚀 नागरिक पंजीकरण करें",
    "btn_citizen_signin": "🔑 नागरिक साइन इन",
    "btn_admin_portal": "🏛️ नगरपरिषद प्रशासक पोर्टल",
    "btn_submit_complaint": "📝 नई शिकायत दर्ज करें",
    "btn_view_dashboard": "📊 नागरिक डैशबोर्ड देखें",
    "btn_admin_dashboard": "💼 प्रशासन डैशबोर्ड खोलें",
    "stat_total_complaints": "कुल दर्ज नागरिक शिकायतें",
    "stat_resolved_complaints": "सफलतापूर्वक हल की गईं",
    "stat_active_departments": "सक्रिय नगर निगम विभाग",

    // 4-Step Lifecycle
    "workflow_eyebrow": "पारदर्शी कार्यप्रणाली",
    "workflow_title": "शिकायत निवारण के 4 सरल चरण",
    "workflow_desc": "हर शिकायत दर्ज होने से लेकर धरातल पर काम पूरा होने तक पूरी तरह पारदर्शी और समयबद्ध होती है।",
    "step1_title": "1. दर्ज की गई (Submitted)",
    "step1_desc": "नागरिक फोटो, सटीक पते और श्रेणी के साथ ऑनलाइन शिकायत दर्ज करते हैं। तुरंत ट्रैकिंग नंबर जारी होता है।",
    "step2_title": "2. आवंटित (Assigned)",
    "step2_desc": "नगर निगम प्रशासन प्राथमिकता जांचकर शिकायत को संबंधित विभाग (सड़क, जल, स्वच्छता, विद्युत) को सौंपता है।",
    "step3_title": "3. प्रगति पर (In Progress)",
    "step3_desc": "फील्ड कर्मचारी मौके पर पहुंचकर कार्य शुरू करते हैं और पोर्टल पर काम की स्थिति अपडेट करते हैं।",
    "step4_title": "4. हल किया गया (Resolved)",
    "step4_desc": "कार्य पूरा होने के बाद निरीक्षण कर शिकायत बंद की जाती है और नागरिक को त्वरित सूचना मिलती है।",

    // Multilingual Civic Section
    "lang_section_badge": "🌐 बहुभाषी नागरिक सहायता अनुभाग",
    "lang_section_title": "अपनी सहज भाषा में नागरिक सेवाएं और सहायता",
    "lang_section_desc": "सभी नागरिकों की सहूलियत और आराम के लिए यह पोर्टल पूर्ण रूप से हिंदी और मराठी में उपलब्ध है। अपनी पसंदीदा भाषा चुनें।",
    "tab_marathi": "🚩 मराठी नागरी विभाग",
    "tab_hindi": "🚩 हिंदी नागरिक अनुभाग",
    "tab_both": "🌐 दोनों भाषाएं देखें / View Both",

    // Marathi Card Specifics
    "marathi_card_badge": "महाराष्ट्र शासन व महानगरपालिका नागरी सेवा",
    "marathi_card_title": "नागरिक सुलभता व मराठी भाषा सहाय्य कक्ष",
    "marathi_card_intro": "आपल्या सोयीसाठी आणि सुलभतेसाठी स्मार्ट सिटी कनेक्ट पोर्टल आता संपूर्ण मराठीत उपलब्ध आहे. आपल्या वॉर्डातील किंवा परिसरातील रस्ते, पाणीपुरवठा, स्वच्छता, सांडपाणी, पथदिवे यांसारख्या कोणत्याही समस्येचे घरबसल्या थेट निवारण करा.",
    "marathi_f1_title": "जलद तक्रार नोंदणी",
    "marathi_f1_desc": "कोणत्याही कागदपत्रांशिवाय अवघ्या २ मिनिटांत फोटो, पत्ता आणि समस्येचे स्वरूप जोडून तक्रार नोंदवा.",
    "marathi_f2_title": "थेट स्थिती ट्रॅकिंग (Live Status)",
    "marathi_f2_desc": "तक्रार कोणत्या विभागात प्रलंबित आहे, कोणता अधिकारी काम करत आहे याची संपूर्ण माहिती २४x७ ऑनलाइन पहा.",
    "marathi_f3_title": "नागरी हेल्पलाईन व संपर्क",
    "marathi_f3_desc": "महानगरपालिका टोल-फ्री क्रमांक १८००-स्मार्ट-सिटी आणि वॉर्ड नियंत्रण कक्ष सतत आपल्या सेवेत हजर.",
    "btn_switch_marathi": "मराठीत पोर्टल वापरा (Switch to Marathi)",
    "btn_marathi_lodge": "📝 नवी तक्रार नोंदवा",

    // Hindi Card Specifics
    "hindi_card_badge": "नगर निगम नागरिक सेवा एवं शिकायत निवारण",
    "hindi_card_title": "नागरिक सुविधा एवं हिंदी भाषा सहायता केंद्र",
    "hindi_card_intro": "सभी नागरिकों की सहूलियत और आराम के लिए स्मार्ट सिटी कनेक्ट पोर्टल पूर्ण हिंदी भाषा में उपलब्ध है। आपके मोहल्ले या सेक्टर की सड़क मरम्मत, पेयजल, स्ट्रीटलाइट, सीवरेज अथवा कचरा प्रबंधन की समस्याओं का त्वरित और पारदर्शी समाधान पाएं।",
    "hindi_f1_title": "सरल ऑनलाइन शिकायत",
    "hindi_f1_desc": "बिना किसी कतार या कार्यालय गए, फोटो और सही पते के साथ मात्र 2 मिनट में अपनी शिकायत ऑनलाइन दर्ज करें।",
    "hindi_f2_title": "लाइव स्टेटस ट्रैकिंग",
    "hindi_f2_desc": "अपनी शिकायत की वास्तविक प्रगति, संबंधित विभाग और क्षेत्रीय अधिकारी की जांच रिपोर्ट कभी भी ऑनलाइन देखें।",
    "hindi_f3_title": "24x7 हेल्पलाइन व सहायता",
    "hindi_f3_desc": "नगर निगम टोल-फ्री हेल्पलाइन 1800-SMART-CITY और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।",
    "btn_switch_hindi": "हिंदी में पोर्टल देखें (Active in Hindi)",
    "btn_hindi_lodge": "📝 नई शिकायत दर्ज करें",

    // Service Categories
    "services_eyebrow": "नागरिक सेवा सूची",
    "services_title": "आप किन समस्याओं की शिकायत कर सकते हैं?",
    "services_desc": "आपके स्थानीय नगर निगम द्वारा प्रदान की जाने वाली सभी प्रमुख शहरी सेवाओं की सूची।",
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

    // Capabilities Section
    "caps_eyebrow": "प्लेटफॉर्म की मुख्य क्षमताएं",
    "caps_title": "जवाबदेह और पारदर्शी नगर निगम सेवा हेतु निर्मित",
    "cap1_title": "फोटो साक्ष्य संलग्न करने की सुविधा",
    "cap1_desc": "समस्या की फोटो अपलोड करें, जिससे फील्ड टीम को मौके पर पहुंचकर समस्या हल करने में आसानी होती है।",
    "cap2_title": "वास्तविक समय (Live) ट्रैकिंग",
    "cap2_desc": "बिना दफ्तर के चक्कर काटे, अपने संदर्भ कोड से 24x7 कभी भी शिकायत की स्थिति जांचें।",
    "cap3_title": "केंद्रीकृत प्रशासन व निगरानी",
    "cap3_desc": "वरिष्ठ अधिकारी तात्कालिकता तय कर तुरंत संबंधित विभागों को कार्य आवंटित करते हैं।",
    "cap4_title": "त्वरित इन-ऐप नागरिक अलर्ट",
    "cap4_desc": "शिकायत की स्थिति बदलते ही या प्रशासनिक टिप्पणी जुड़ते ही नागरिक को तुरंत सूचना मिलती है।",

    // Benefits Section
    "benefits_citizen_title": "👥 नागरिकों के लिए लाभ",
    "b_c1": "✔️ कागज-मुक्त: कार्यालय के चक्कर काटने और भौतिक फॉर्म भरने की कोई आवश्यकता नहीं।",
    "b_c2": "✔️ पारदर्शी ट्रैकिंग: किस विभाग और अधिकारी के पास कार्य है, इसकी पूरी समयरेखा दिखती है।",
    "b_c3": "✔️ फोटो सत्यापन: सटीक स्थान और समस्या की गंभीरता दिखाने के लिए फोटो जोड़ें।",
    "b_c4": "✔️ गोपनीयता सुरक्षित: आपकी व्यक्तिगत जानकारी और शिकायतें पूरी तरह सुरक्षित रहती हैं।",

    "benefits_admin_title": "🏛️ नगर निगम प्रशासन के लिए लाभ",
    "b_a1": "✔️ त्वरित विभाग प्रेषण: सड़क, जल, स्वच्छता और विद्युत अभियंताओं को तुरंत शिकायतें भेजें।",
    "b_a2": "✔️ प्राथमिकता नियंत्रण: आपातकालीन खतरों को सबसे पहले हल करने हेतु निर्देशित करें।",
    "b_a3": "✔️ पारदर्शी ऑडिट ट्रेल: प्रत्येक आवंटन, प्रगति टिप्पणी और समाधान समय स्थायी रूप से दर्ज रहता है।",
    "b_a4": "✔️ एनालिटिक्स और सांख्यिकी: लंबित और हल की गई शिकायतों के रियल-टाइम चार्ट्स देखें।",

    // Submit Complaint Page
    "submit_heading": "नगर निगम नागरिक शिकायत / सेवा अनुरोध दर्ज करें",
    "submit_subheading": "नगर निगम को समस्या सूचित करने के लिए नीचे दिए गए विवरण भरें",
    "label_title": "शिकायत का शीर्षक",
    "placeholder_title": "उदा. मुख्य सड़क पर गहरा गड्ढा वाहनों को क्षतिग्रस्त कर रहा है",
    "help_title": "एक संक्षिप्त और स्पष्ट शीर्षक दें (कम से कम 5 अक्षर)",
    "label_category": "नगर निगम श्रेणी / विभाग",
    "select_category": "-- नगर निगम श्रेणी चुनें --",
    "help_category": "शिकायत अपने आप संबंधित नगर निगम विभाग को भेजी जाती है",
    "label_priority": "प्राथमिकता स्तर",
    "help_priority": "तत्काल सार्वजनिक सुरक्षा खतरे के लिए 'अति-आवश्यक (Urgent)' चुनें",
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
    "btn_submit_grievance": "नगर निगम को शिकायत सबमिट करें",

    // Statuses
    "status_submitted": "दर्ज (Submitted)",
    "status_assigned": "आवंटित (Assigned)",
    "status_in_progress": "प्रगति पर (In Progress)",
    "status_resolved": "हल किया गया (Resolved)",

    // Priorities
    "priority_low": "निम्न (Low)",
    "priority_medium": "मध्यम (Medium)",
    "priority_high": "उच्च (High)",
    "priority_urgent": "अति-आवश्यक (Urgent)",

    // Footer
    "footer_about_title": "स्मार्ट सिटी कनेक्ट",
    "footer_about_text": "नागरिक भागीदारी बढ़ाने, कार्यप्रवाह को सुव्यवस्थित करने और पारदर्शिता को बढ़ावा देने के लिए डिज़ाइन किया गया एक आधुनिक डिजिटल नगर निगम पोर्टल।",
    "footer_division": "🏛️ नगर निगम नागरिक संचालन एवं जनसंपर्क प्रभाग",
    "footer_services_title": "नागरिक सेवाएं",
    "footer_link_submit": "नई शिकायत दर्ज करें",
    "footer_link_track": "शिकायत की स्थिति जांचें",
    "footer_link_catalog": "नागरिक सेवा कैटलॉग",
    "footer_link_lifecycle": "समाधान जीवनचक्र",
    "footer_admin_title": "प्रशासन एवं प्रोजेक्ट",
    "footer_link_admin": "नगर निगम व्यवस्थापक लॉगिन",
    "footer_link_about": "पोर्टल के बारे में",
    "footer_link_contact": "विभाग निर्देशिका",
    "footer_link_download": "📥 प्रोजेक्ट ज़िप (ZIP) डाउनलोड करें",
    "footer_help_title": "हेल्पलाइन एवं नागरिक सहायता",
    "footer_tollfree": "📞 नागरिक टोल-फ्री: 1800-SMART-CITY",
    "footer_email": "✉️ ईमेल: support@smartcity.gov",
    "footer_available": "आपातकालीन नागरिक सेवाओं के लिए 24x7 उपलब्ध।",
    "footer_copyright": "स्मार्ट सिटी कनेक्ट — नगर निगम सेवा एवं शिकायत पोर्टल। सर्वाधिकार सुरक्षित।"
  }
};

/**
 * Get active language from localStorage or fallback to default 'en'
 */
function getCurrentLanguage() {
  return localStorage.getItem('portal_lang') || 'en';
}

/**
 * Set and apply the active language
 */
function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) {
    lang = 'en';
  }
  localStorage.setItem('portal_lang', lang);
  document.documentElement.setAttribute('lang', lang);
  
  // Update Font family if Marathi/Hindi selected
  if (lang === 'mr' || lang === 'hi') {
    document.body.classList.add('devanagari-active');
  } else {
    document.body.classList.remove('devanagari-active');
  }

  // Update UI texts
  applyTranslations(lang);

  // Update active state in language selector buttons
  updateLanguageButtons(lang);
}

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

  // Category dropdown dynamic labels if present
  const categorySelect = document.getElementById('category');
  if (categorySelect) {
    const categoryTranslations = {
      en: {
        "Road damage and potholes": "Road damage and potholes",
        "Water supply problems": "Water supply problems",
        "Drainage and sewage": "Drainage and sewage",
        "Garbage collection and sanitation": "Garbage collection and sanitation",
        "Streetlight problems": "Streetlight problems",
        "Public infrastructure damage": "Public infrastructure damage",
        "Public park and public property issues": "Public park and public property issues",
        "Other municipal issues": "Other municipal issues"
      },
      mr: {
        "Road damage and potholes": "रस्ते आणि खड्डे समस्या (Road damage & potholes)",
        "Water supply problems": "पाणीपुरवठा समस्या (Water supply problems)",
        "Drainage and sewage": "सांडपाणी व गटारे (Drainage and sewage)",
        "Garbage collection and sanitation": "कचरा आणि स्वच्छता (Garbage & sanitation)",
        "Streetlight problems": "पथदिवे / स्ट्रीटलाइट समस्या (Streetlight problems)",
        "Public infrastructure damage": "सार्वजनिक पायाभूत सुविधा नुकसान (Public infrastructure)",
        "Public park and public property issues": "सार्वजनिक बागा व उद्याने (Public parks & property)",
        "Other municipal issues": "इतर महापालिका समस्या (Other municipal issues)"
      },
      hi: {
        "Road damage and potholes": "सड़क क्षति एवं गड्ढे (Road damage & potholes)",
        "Water supply problems": "पेयजल आपूर्ति समस्याएं (Water supply problems)",
        "Drainage and sewage": "नाली एवं सीवरेज निकासी (Drainage and sewage)",
        "Garbage collection and sanitation": "कचरा एवं स्वच्छता (Garbage & sanitation)",
        "Streetlight problems": "स्ट्रीटलाइट समस्या (Streetlight problems)",
        "Public infrastructure damage": "सार्वजनिक बुनियादी ढांचा क्षति (Public infrastructure)",
        "Public park and public property issues": "पार्क एवं सार्वजनिक संपत्ति (Public parks & property)",
        "Other municipal issues": "अन्य नगर निगम समस्याएं (Other municipal issues)"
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
      en: { "Low": "Low", "Medium": "Medium", "High": "High", "Urgent": "Urgent" },
      mr: { "Low": "कमी (Low)", "Medium": "मध्यम (Medium)", "High": "उच्च (High)", "Urgent": "तातडीचे (Urgent - तत्काळ कारवाई)" },
      hi: { "Low": "निम्न (Low)", "Medium": "मध्यम (Medium)", "High": "उच्च (High)", "Urgent": "अति-आवश्यक (Urgent - त्वरित कार्रवाई)" }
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
  const marathiCard = document.getElementById('marathiSectionCard');
  const hindiCard = document.getElementById('hindiSectionCard');
  const tabBtns = document.querySelectorAll('.lang-tab-btn');

  tabBtns.forEach(b => b.classList.remove('active'));

  const activeBtn = document.querySelector(`.lang-tab-btn[data-target="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add('active');

  if (tabId === 'marathi') {
    if (marathiCard) marathiCard.style.display = 'block';
    if (hindiCard) hindiCard.style.display = 'none';
  } else if (tabId === 'hindi') {
    if (marathiCard) marathiCard.style.display = 'none';
    if (hindiCard) hindiCard.style.display = 'block';
  } else {
    // Both
    if (marathiCard) marathiCard.style.display = 'block';
    if (hindiCard) hindiCard.style.display = 'block';
  }
}

// Auto-initialize on DOM ready
document.addEventListener('DOMContentLoaded', function () {
  const currentLang = getCurrentLanguage();
  setLanguage(currentLang);
});
