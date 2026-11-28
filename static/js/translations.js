/**
 * Shirpur-Varwade Municipal Council: Multilingual Engine (English default, Hindi toggle)
 * Provides seamless in-browser translation, reactive UI updates,
 * and state persistence for civic accessibility and citizen engagement.
 */

const TRANSLATIONS = {
  en: {
  "brand_title": "Shirpur-Varwade Municipal Council",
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
  "ticker_text_1": "Regarding Public Awareness and Stakeholder Consultation for Civic Development 2026 — Shirpur Warwade Municipal Council.",
  "ticker_text_2": "Shirpur Warwade Municipal Council: 24x7 Online Citizen Grievance Redressal and Urban Civic Services Active.",
  "ticker_text_3": "Civic Emergency Control Room: 02563-255013 | Toll-Free Helpline: 1800-233-5013",
  "hero_badge": "🌟 MUNICIPAL CIVIC GOVERNANCE PORTAL",
  "hero_title": "Transparent & Accountable Governance",
  "hero_desc": "Empowering citizens to report civic grievances, track resolutions in real-time, and partner with local municipal departments for cleaner, safer, and better-governed urban neighborhoods.",
  "btn_register_citizen": "🚀 Register as Citizen",
  "btn_citizen_signin": "🔑 Citizen Sign In",
  "btn_admin_portal_btn": "🏛️ Municipal Admin Portal",
  "btn_submit_complaint": "📝 Submit New Complaint",
  "btn_view_dashboard": "📊 View Citizen Dashboard",
  "btn_admin_dashboard": "💼 Go to Admin Dashboard",
  "stat_total_complaints": "Civic Complaints Logged",
  "stat_resolved_complaints": "Resolved & Closed",
  "stat_active_departments": "Active Municipal Depts",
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
  "english_card_intro": "For your convenience and ease of access, the Shirpur-Varwade Municipal Council portal is available in full English. Report and resolve any municipal issue in your neighborhood directly from home.",
  "english_f1_title": "Fast Grievance Submission",
  "english_f1_desc": "Submit a complaint in under 2 minutes with photos, exact address, and department selection without visiting council offices.",
  "english_f2_title": "Live Status Tracking",
  "english_f2_desc": "Track real-time progress, assigned field officers, and inspect inspection reports 24x7 online.",
  "english_f3_title": "Civic Helpline & Assistance",
  "english_f3_desc": "Shirpur-Varwade Control Room and Toll-Free assistance desk are always ready to assist citizens.",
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
  "footer_about_title": "Shirpur-Varwade Municipal Council",
  "footer_about_text": "A centralized digital municipal service request and complaint management platform designed to foster civic participation, streamline municipal workflows, and promote transparency.",
  "footer_division": "🏛️ Shirpur-Varwade Municipal Council Service Portal",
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
  "footer_tollfree": "📞 Civic Helpline: Information pending",
  "footer_email": "✉️ Email: Information pending",
  "footer_available": "24x7 Available for emergency civic services.",
  "footer_copyright": "Shirpur-Varwade Municipal Council — Citizen Service & Grievance Portal. All rights reserved."
},
  hi: {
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
  "ticker_text_1": "शिरपुर-वरवाडे नगर परिषद: नागरिक विकास एवं जनसहभागिता अभियान 2026 सक्रिय।",
  "ticker_text_2": "शिरपुर-वरवाडे नगर परिषद: 24x7 ऑनलाइन नागरिक शिकायत निवारण एवं शहरी सेवाएं उपलब्ध।",
  "ticker_text_3": "आपातकालीन नियंत्रण कक्ष: 02563-255013 | टोल-फ्री हेल्पलाइन: 1800-233-5013",
  "hero_badge": "🌟 नगर परिषद नागरिक सेवा एवं शिकायत निवारण पोर्टल",
  "hero_title": "पारदर्शी एवं जवाबदेह नागरिक प्रशासन",
  "hero_desc": "अपने शहर की समस्याओं की ऑनलाइन शिकायत दर्ज करें, वास्तविक समय में निवारण प्रगति देखें और अपने नगर को स्वच्छ व सुरक्षित बनाने में नगर परिषद का सहयोग करें।",
  "btn_register_citizen": "🚀 नागरिक पंजीकरण करें",
  "btn_citizen_signin": "🔑 नागरिक साइन इन",
  "btn_admin_portal_btn": "🏛️ नगर परिषद प्रशासक पोर्टल",
  "btn_submit_complaint": "📝 नई शिकायत दर्ज करें",
  "btn_view_dashboard": "📊 नागरिक डैशबोर्ड देखें",
  "btn_admin_dashboard": "💼 प्रशासन डैशबोर्ड खोलें",
  "stat_total_complaints": "कुल दर्ज नागरिक शिकायतें",
  "stat_resolved_complaints": "सफलतापूर्वक हल की गईं",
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
  "english_f3_desc": "शिरपुर-वरवाडे नियंत्रण कक्ष और टोल-फ्री सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।",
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
  "hindi_f3_desc": "नगर परिषद हेल्पलाइन और आपातकालीन सहायता डेस्क सदैव आपके सहयोग हेतु तत्पर।",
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
  "footer_tollfree": "📞 नागरिक हेल्पलाइन: जानकारी जल्द उपलब्ध होगी",
  "footer_email": "✉️ ईमेल: जानकारी जल्द उपलब्ध होगी",
  "footer_available": "आपातकालीन नागरिक सेवाओं के लिए 24x7 उपलब्ध।",
  "footer_copyright": "शिरपुर-वरवाडे नगर परिषद — नगर परिषद सेवा एवं शिकायत पोर्टल। सर्वाधिकार सुरक्षित।"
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
  const englishCard = document.getElementById('englishSectionCard') || document.getElementById('marathiSectionCard');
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
