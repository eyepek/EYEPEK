import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaPhoneAlt, FaLaptopCode, FaDesktop, FaNetworkWired, FaUniversity, FaFileAlt, FaClipboardCheck, FaCode } from 'react-icons/fa';
import { useLanguage } from '../LanguageContext';

const servicePages = {
  'aicte-documentation': {
    title: 'AICTE Documentation & Compliance Support',
    processTitle: 'How AICTE documentation support works',
    process: ['Identify the institution, programme and the AICTE requirements that apply.', 'Review the latest official notices, approval handbook and applicable checklist.', 'Organise institutional information and supporting documents for internal review.', 'The institution submits its application through the official channel; AICTE and the competent authority make all decisions.'],
    metaTitle: 'AICTE Documentation Support & Compliance Guidance | EYEPEK',
    description: 'EYEPEK offers process guidance and documentation support for applicable AICTE-related requirements, institutional records, compliance preparation and renewal paperwork. Official approval decisions remain with AICTE and the competent authority.',
    intro: 'Practical guidance for colleges and educational institutions preparing applicable AICTE-related documentation, institutional records, compliance information and renewal paperwork.',
    services: [
      'Guidance to understand which AICTE processes and requirements may apply to an institution or programme',
      'AICTE-related document checklist preparation using current official guidance',
      'Organisation of faculty, infrastructure, facilities and institutional records',
      'Support arranging declarations, policies, proceedings and supporting documents',
      'Compliance and renewal documentation preparation guidance',
      'Internal document review for completeness and consistency before institutional submission',
      'Guidance to identify official AICTE notices, portals and applicable deadlines',
    ],
    faqs: [
      ['Does EYEPEK issue AICTE approval?', 'No. EYEPEK is an independent guidance and documentation support provider. Approval and regulatory decisions are made only by AICTE and the competent authorities.'],
      ['Which AICTE documents does an institution need?', 'Requirements depend on the institution, programme and applicable process. Start with the latest official AICTE handbook, notices and portal instructions; EYEPEK can help organise records against the applicable checklist.'],
      ['Can EYEPEK help with compliance and renewal preparation?', 'EYEPEK can help organise institutional records and prepare documentation for internal review. The institution must verify current requirements and submit through the official channel.'],
    ],
    note: 'EYEPEK is an independent guidance and documentation support service, not AICTE or a government regulator. Applicability, eligibility, fees, deadlines and submission requirements must be verified from current official AICTE guidance. Only AICTE and the competent authorities can grant approval or make regulatory decisions.',
  },
  'college-affiliation': {
    title: 'College Affiliation & University Documentation Support',
    processTitle: 'How college affiliation support works',
    process: ['Identify the university, state authority, college and proposed programmes.', 'Confirm the current affiliation rules, eligibility conditions and official checklist.', 'Organise land, building, faculty, governing body, infrastructure and institutional records as applicable.', 'The institution submits its application; the university or competent authority conducts review and makes the final decision.'],
    metaTitle: 'College Affiliation & University Documentation Support | EYEPEK',
    description: 'Get process guidance and documentation support for college affiliation, university coordination, institutional records, continuation of affiliation, compliance and renewal preparation with EYEPEK.',
    intro: 'Structured process guidance for colleges and institutions preparing university affiliation applications, continuation records, institutional documents and compliance paperwork.',
    services: [
      'University affiliation process guidance for colleges and academic programmes',
      'Affiliation and continuation-of-affiliation document checklist preparation',
      'Organisation of governing body, trust or society and institutional records, as applicable',
      'Guidance on faculty, infrastructure, land, building and facility documentation',
      'Support arranging proceedings, declarations, policies and institutional reports',
      'Compliance, inspection-readiness and renewal documentation guidance',
      'University coordination and application-readiness support',
    ],
    faqs: [
      ['Are college affiliation requirements the same for every university?', 'No. Requirements can vary by university, programme, institution type and academic session. Confirm the current checklist directly with the relevant university and competent authority.'],
      ['What records may be needed for an affiliation application?', 'Depending on the applicable rules, institutions may need governance, faculty, land, building, infrastructure and other institutional records. Use the current official university checklist rather than a generic list.'],
      ['Can EYEPEK guarantee university affiliation?', 'No. EYEPEK provides independent process guidance and document organisation. The university or competent authority reviews the application and makes the final decision.'],
    ],
    note: 'Affiliation rules differ by university, state, course and academic session. EYEPEK provides independent process guidance and document organisation only; it is not a university or approval authority and cannot guarantee affiliation. Verify current requirements and decisions with the relevant university and competent authority.',
  },
  'data-providing-services': {
    title: 'College, University, Course, Business Data & Market Research Services',
    processTitle: 'How EYEPEK data services work',
    process: [
      'Discuss the purpose, target geography, data fields, preferred format and intended use of the information.',
      'Identify suitable publicly available or authorised sources and agree the scope, source requirements and checking date.',
      'Compile and organise the requested information, carrying source notes and basic consistency checks where practical.',
      'Deliver the agreed data in a spreadsheet, structured list or research-report format, with scope and limitations explained.',
    ],
    metaTitle: 'College, University, Admission & Business Data Services | EYEPEK',
    description: 'EYEPEK provides scoped college and university data, course and admission information, company and business data, and market research using publicly available or authorised sources.',
    intro: 'EYEPEK helps colleges, universities, students, companies and organisations access well-organised information for planning and research. Request a college or university directory, course and admission details, company and business profiles, or a market research dataset. We confirm the source, coverage, fields, checking date and delivery format before starting.',
    services: [
      'College and university data: institution profiles, official websites, publicly listed contact channels, locations, institution types and published programme information',
      'College affiliation, recognition and status information compiled from relevant public or authorised sources, with official verification recommended',
      'Course and admission data: course names, duration, published eligibility criteria, admission process, application links, published fees and announced dates',
      'Company and business data: business profiles, sectors, products or services, official websites, business locations and publicly listed contact channels',
      'Market research data: industry overviews, competitor mapping from public information, market trends, product or service comparisons and pricing research',
      'Custom data compilation, categorised institution or business lists, and research summaries based on an agreed brief',
      'Delivery in agreed formats such as Excel, CSV, structured lists or concise research reports, subject to project scope',
    ],
    faqs: [
      ['What types of data does EYEPEK provide?', 'EYEPEK can discuss college and university data, course and admission data, company and business data, and market research information. The exact fields and coverage are confirmed for each request.'],
      ['Can you provide customised college or university lists?', 'Yes, a custom list can be scoped by institution type, course, location, university or other relevant public criteria. Availability and fields depend on the sources that can lawfully be used.'],
      ['Can admission information include fees and deadlines?', 'Published fees, eligibility details, application links and announced dates may be included when available from a suitable source. These details can change, so applicants should confirm them with the institution before making a decision.'],
      ['What format will the data be delivered in?', 'Depending on the requirement, delivery may be arranged as an Excel workbook, CSV file, structured list or research summary. Format, fields and delivery scope are agreed before work starts.'],
      ['How do you check data accuracy?', 'EYEPEK can record source references and checking dates and perform basic consistency checks. Public information can change; no dataset should be treated as a substitute for confirmation from the original institution or business.'],
      ['Do you provide private or confidential personal information?', 'No. EYEPEK’s data service is limited to information that is publicly available or that the provider is authorised to share. We do not offer confidential records, unlawfully obtained data or private personal contact databases.'],
    ],
    note: 'Data coverage, fields, source types, checking date, permitted use, format and charges are confirmed for each project. Information is compiled from publicly available or authorised sources; availability and accuracy can vary, and details may change. Users should verify admissions, fees, recognition, affiliation, company status and other material facts with the original institution, business or competent authority before relying on them. EYEPEK does not provide confidential or unlawfully obtained personal data.',
  },
  education: {
    title: 'Admission & Career Consultancy',
    processTitle: 'How admission guidance works',
    process: ['Choose a course and shortlist colleges.', 'Confirm eligibility, fees, availability and dates with the college.', 'Prepare the documents on the institution’s latest checklist.', 'Apply directly to the institution; it makes the admission decision.'],
    metaTitle: 'Admission Guidance & Documents Support | EYEPEK',
    description: 'Get guidance on course options, college admission steps, eligibility questions, application documents, and career pathways with EYEPEK.',
    intro: 'Get clear guidance on choosing a course, understanding eligibility, exploring college options, preparing admission documents and planning your next academic step.',
    services: [
      'Course selection guidance for BBA, BCA, MBA, MCA, undergraduate, postgraduate and selected professional programmes',
      'Career pathway discussions based on your education, interests and goals',
      'Admission process guidance, application timelines and important steps',
      'College shortlisting support and questions to compare before applying',
      'Eligibility review guidance and a list of points to confirm with the institution',
      'Admission document checklist, document organisation and application-readiness support',
      'Guidance on university notices, semester forms and other student academic processes',
    ],
    faqs: [
      ['How do I choose the right course?', 'Compare your interests, previous education, career goals, course structure and the eligibility criteria published by each institution. EYEPEK can help you organise these questions and compare options.'],
      ['What documents are usually needed for admission?', 'Document requirements vary by course and institution. Commonly requested records may include previous academic marksheets, identity details, photographs and category or other certificates where applicable. Always follow the college’s current checklist.'],
      ['Does EYEPEK guarantee admission or a seat?', 'No. EYEPEK provides independent course and admission guidance. Applications are assessed and admission decisions are made by the respective institutions.'],
    ],
    note: 'Course availability, eligibility, fees, admissions, affiliation, and approvals must be confirmed with the relevant institution or authority. EYEPEK does not guarantee admission or official approval.',
  },
  'online-tutoring': {
    title: 'Online Tutoring & Learning',
    processTitle: 'How online tutoring works',
    process: [
      'Open EYEPEK Learning and register as a student, or contact our team to ask about tutoring.',
      'Share your class or course, subject, learning goals and preferred session times.',
      'Our team can confirm whether a suitable tutor and time slot are currently available.',
      'Agree the session format, schedule and fees before any tutoring is arranged.',
    ],
    metaTitle: 'Online Tutoring Services & Online Tutors | EYEPEK',
    description: 'EYEPEK is developing an online tutoring network for school, college, computer and programming learning. Contact our team to enquire about current tutor availability and tutor onboarding.',
    intro: 'Explore subject-focused online tutoring support and ask EYEPEK about suitable tutor options.',
    services: [
      'School and college subject tutoring enquiries across selected subjects',
      'Computer fundamentals, programming and practical digital-skills learning',
      'One-to-one and small-group learning enquiries, subject to tutor availability',
      'Concept clarification, practice support and exam preparation guidance',
      'Assignment and project concept support (not submission or academic misconduct)',
      'Tutor onboarding enquiries and teaching-profile review through EYEPEK Learning',
    ],
    note: 'Tutor discovery, session booking and live-classroom features are still in development. Current tutor availability, session arrangements and fees must be confirmed with EYEPEK. Tutor accounts are subject to profile review.',
  },
  'it-support': {
    title: 'IT & Computer Support Services',
    processTitle: 'How an IT support request works',
    process: ['Describe the device, problem and when it started.', 'Share the device model, operating system and any error message if available.', 'EYEPEK discusses remote troubleshooting or a site visit, subject to availability.', 'Confirm the scope, estimated charges and data-backup steps before work begins.'],
    metaTitle: 'IT & Computer Support Services | EYEPEK',
    description: 'EYEPEK IT support includes computer troubleshooting, software and operating system installation, printer support, Wi-Fi, networking, CCTV, and maintenance assistance.',
    intro: 'Practical technical support for home users, students, offices, and small businesses.',
    services: [
      'Desktop, laptop and computer troubleshooting with repair coordination',
      'Windows installation, driver setup and software configuration',
      'Printer installation, sharing, scanning and troubleshooting',
      'Wi-Fi, router, LAN and small-office networking setup',
      'CCTV camera installation and basic system configuration support',
      'Office IT setup, server and peripheral assistance',
      'Website, database and mobile-app project enquiries',
      'Remote troubleshooting, on-site visits and AMC enquiries, subject to availability',
    ],
    note: 'Please contact EYEPEK to confirm service availability, visit arrangements, and pricing before booking.',
  },
  'home-services': {
    title: 'Home Maintenance Services',
    processTitle: 'How a home service request works',
    process: ['Choose the type of work: plumbing, electrical, installation or maintenance.', 'Share your area, a short description and photos if useful.', 'Confirm technician availability, visit arrangements and materials required.', 'Review the estimate and agree the work details before scheduling.'],
    metaTitle: 'Home Maintenance Services | EYEPEK',
    description: 'Ask EYEPEK about home maintenance support, plumbing, electrician work, fan and light fitting, appliance installation, AC support, and CCTV setup.',
    intro: 'Get help coordinating everyday home maintenance and installation needs.',
    services: [
      'Plumbing and routine household maintenance enquiries',
      'Electrical work, switchboard, fan and light fitting',
      'Appliance installation and repair coordination',
      'AC installation, servicing and maintenance enquiries',
      'CCTV and home security camera setup',
      'Visit scheduling and estimate confirmation before work begins',
    ],
    note: 'Service coverage and technician availability may vary by location. Confirm details and pricing with EYEPEK before arranging work.',
  },
  'business-support': {
    title: 'College Affiliation, AICTE & Institution Support',
    processTitle: 'How institution support works',
    process: ['Identify the college, course and relevant university or regulator.', 'Check which affiliation or approval process applies to that course.', 'Organise records against the latest official checklist.', 'The institution submits the application; the authority reviews and decides.'],
    metaTitle: 'College Affiliation & AICTE Documentation Support | EYEPEK',
    description: 'EYEPEK provides process and documentation guidance for college affiliation, AICTE-related paperwork, compliance and renewals, plus institution and business support.',
    intro: 'Organised process and documentation guidance for colleges, institutions, and businesses.',
    services: [
      'University affiliation and continuation-of-affiliation process guidance',
      'AICTE-related applicability checks and documentation organisation, where relevant',
      'College establishment and institutional documentation checklists',
      'Faculty, governing body, infrastructure and statutory record organisation',
      'Compliance, inspection-readiness and renewal paperwork support',
      'Project reports, declarations, proceedings and institutional file preparation',
      'Office IT, computer, printer and networking assistance for institutions',
    ],
    note: 'EYEPEK provides process guidance and documentation support only. AICTE, government, university, and regulatory approvals or affiliation decisions are made solely by the relevant authorities.',
  },
};

// Keep the previous public URL working while old navigation links are refreshed.
servicePages['database-services'] = servicePages['data-providing-services'];

const serviceHindi = {
 'aicte-documentation': {
  title:'AICTE दस्तावेज़ और अनुपालन सहायता', metaTitle:'AICTE दस्तावेज़ सहायता और अनुपालन मार्गदर्शन | EYEPEK',
  description:'जहाँ लागू हो, AICTE प्रक्रिया, संस्थागत रिकॉर्ड, अनुपालन और नवीनीकरण संबंधी दस्तावेज़ों के लिए मार्गदर्शन। अंतिम निर्णय AICTE और सक्षम प्राधिकरण का होता है।',
  intro:'कॉलेजों और शैक्षणिक संस्थानों के लिए लागू AICTE दस्तावेज़, संस्थागत रिकॉर्ड और अनुपालन तैयारी में व्यावहारिक मार्गदर्शन।',
  processTitle:'AICTE दस्तावेज़ सहायता कैसे काम करती है',
  process:['संस्थान और कोर्स के लिए लागू AICTE आवश्यकताओं की पहचान करें।','नवीनतम आधिकारिक सूचना और चेकलिस्ट देखें।','संस्थागत जानकारी और सहायक दस्तावेज़ व्यवस्थित करें।','संस्थान आधिकारिक माध्यम से आवेदन जमा करता है; निर्णय AICTE और सक्षम प्राधिकरण लेते हैं।'],
  services:['लागू AICTE प्रक्रिया और आवश्यकताओं को समझने में मार्गदर्शन','AICTE दस्तावेज़ों की चेकलिस्ट और रिकॉर्ड व्यवस्थित करना','फैकल्टी, इंफ्रास्ट्रक्चर और संस्थागत जानकारी तैयार करने में सहायता','घोषणाएँ, नीतियाँ और कार्यवाही विवरण व्यवस्थित करना','अनुपालन और नवीनीकरण दस्तावेज़ों की तैयारी में मार्गदर्शन','आवेदन से पहले दस्तावेज़ों की पूर्णता जाँचने में सहायता'],
  note:'EYEPEK स्वतंत्र मार्गदर्शन और दस्तावेज़ सहायता देता है; यह AICTE या सरकारी नियामक संस्था नहीं है। लागू नियम और समय-सीमा आधिकारिक AICTE स्रोत से जाँचें। मंज़ूरी का निर्णय केवल AICTE और सक्षम प्राधिकरण लेते हैं।',
 },
 'college-affiliation': {
  title:'कॉलेज संबद्धता और विश्वविद्यालय दस्तावेज़ सहायता', metaTitle:'कॉलेज संबद्धता और विश्वविद्यालय दस्तावेज़ सहायता | EYEPEK',
  description:'कॉलेज संबद्धता, विश्वविद्यालय समन्वय, संस्थागत रिकॉर्ड, निरंतर संबद्धता, अनुपालन और नवीनीकरण के लिए प्रक्रिया व दस्तावेज़ मार्गदर्शन।',
  intro:'कॉलेजों और संस्थानों के लिए विश्वविद्यालय संबद्धता आवेदन, संस्थागत दस्तावेज़ और अनुपालन तैयारी में व्यवस्थित मार्गदर्शन।',
  processTitle:'कॉलेज संबद्धता सहायता कैसे काम करती है',
  process:['संबंधित विश्वविद्यालय, राज्य प्राधिकरण, कॉलेज और कोर्स की पहचान करें।','वर्तमान संबद्धता नियम और आधिकारिक चेकलिस्ट की पुष्टि करें।','लागू होने पर भूमि, भवन, फैकल्टी, गवर्निंग बॉडी और इंफ्रास्ट्रक्चर रिकॉर्ड व्यवस्थित करें।','संस्थान आवेदन जमा करता है; अंतिम निर्णय विश्वविद्यालय या सक्षम प्राधिकरण का होता है।'],
  services:['कॉलेज और कोर्स के लिए विश्वविद्यालय संबद्धता प्रक्रिया का मार्गदर्शन','नई और निरंतर संबद्धता के दस्तावेज़ों की चेकलिस्ट','गवर्निंग बॉडी, ट्रस्ट या सोसाइटी के रिकॉर्ड व्यवस्थित करना, जहाँ लागू हो','फैकल्टी, भूमि, भवन और इंफ्रास्ट्रक्चर दस्तावेज़ों में सहायता','कार्यवाही विवरण, घोषणाएँ, नीतियाँ और संस्थागत रिपोर्ट तैयार करने में मार्गदर्शन','अनुपालन, निरीक्षण तैयारी और नवीनीकरण दस्तावेज़ सहायता','विश्वविद्यालय समन्वय और आवेदन तैयारी में सहायता'],
  note:'संबद्धता के नियम विश्वविद्यालय, राज्य, कोर्स और सत्र के अनुसार अलग होते हैं। EYEPEK स्वतंत्र प्रक्रिया और दस्तावेज़ मार्गदर्शन देता है; संबद्धता की गारंटी नहीं देता। वर्तमान नियम संबंधित विश्वविद्यालय से पक्के करें।',
 },
 'online-tutoring': {
  title:'ऑनलाइन ट्यूटर और ट्यूशन सेवाएँ', metaTitle:'ऑनलाइन ट्यूटर और ट्यूशन सेवाएँ | EYEPEK',
  description:'स्कूल, कॉलेज, कंप्यूटर और प्रोग्रामिंग की पढ़ाई के लिए ऑनलाइन ट्यूटरिंग सहायता और ट्यूटर पंजीकरण की जानकारी।',
  intro:'विषय-आधारित ऑनलाइन पढ़ाई और ट्यूटर से जुड़ने के लिए EYEPEK से जानकारी पाएँ।',
  processTitle:'ऑनलाइन ट्यूटरिंग कैसे शुरू करें',
  process:['EYEPEK Learning खोलें और Student के रूप में रजिस्टर करें या ट्यूटरिंग के बारे में टीम से पूछें।','अपनी कक्षा या कोर्स, विषय, सीखने का लक्ष्य और पसंदीदा समय बताएँ।','हमारी टीम मौजूदा ट्यूटर उपलब्धता और उपयुक्त समय की पुष्टि करने में मदद कर सकती है।','सेशन तय करने से पहले उसका तरीका, समय और फीस पक्की करें।'],
  services:['स्कूल और कॉलेज के विषयों के लिए ऑनलाइन ट्यूटरिंग पूछताछ','कंप्यूटर, प्रोग्रामिंग और व्यावहारिक डिजिटल कौशल सीखना','ट्यूटर की उपलब्धता के अनुसार एक-से-एक विषय सहायता','कॉन्सेप्ट समझने, असाइनमेंट और परीक्षा की तैयारी में मार्गदर्शन','EYEPEK Learning के माध्यम से ट्यूटर पंजीकरण और शिक्षण प्रोफाइल जमा करना'],
  note:'ट्यूटर खोज, सेशन बुकिंग और लाइव क्लासरूम की सुविधाएँ अभी विकास में हैं। मौजूदा ट्यूटर उपलब्धता, सेशन और फीस की पुष्टि EYEPEK से करें। ट्यूटर अकाउंट प्रोफाइल समीक्षा के अधीन हैं।',
 },

 education: {
  title:'प्रवेश और छात्र दस्तावेज़ सहायता', metaTitle:'प्रवेश मार्गदर्शन और दस्तावेज़ सहायता | EYEPEK',
  description:'EYEPEK कोर्स विकल्प समझने, कॉलेज में प्रवेश के चरण जानने, पात्रता संबंधी सवाल तैयार करने और दस्तावेज़ व्यवस्थित करने में मदद करता है।',
  intro:'कोर्स विकल्प, प्रवेश प्रक्रिया और तैयार करने वाले दस्तावेज़ आसान भाषा में समझें।',
  processTitle:'प्रवेश मार्गदर्शन कैसे काम करता है',
  process:['कोर्स चुनें और संभावित कॉलेजों की सूची बनाएँ।','पात्रता, फीस, उपलब्धता और तारीखें कॉलेज से पक्की करें।','संस्थान की नवीनतम सूची के अनुसार दस्तावेज़ तैयार करें।','संस्थान में सीधे आवेदन करें; प्रवेश का निर्णय वही करता है।'],
  services:['BBA, BCA, MBA, MCA और अन्य कोर्सों के बारे में मार्गदर्शन','प्रवेश प्रक्रिया और आवेदन के चरणों की जानकारी','प्रवेश दस्तावेज़ों की चेकलिस्ट और रिकॉर्ड व्यवस्थित करने में सहायता','पात्रता और आवेदन से जुड़े सवाल संबंधित संस्थान से पूछने में मदद'],
  note:'कोर्स की उपलब्धता, पात्रता, फीस और प्रवेश नियम संबंधित संस्थान से पक्के करें। EYEPEK प्रवेश की गारंटी नहीं देता; अंतिम निर्णय कॉलेज का होता है।',
 },
 'business-support': {
  title:'कॉलेज संबद्धता, AICTE और संस्थान सहायता', metaTitle:'कॉलेज संबद्धता और AICTE दस्तावेज़ सहायता | EYEPEK',
  description:'कॉलेज संबद्धता प्रक्रिया, जहाँ लागू हो AICTE से जुड़े कागज़ात, अनुपालन और नवीनीकरण के लिए प्रक्रिया व दस्तावेज़ मार्गदर्शन।',
  intro:'कॉलेजों और संस्थानों के लिए व्यवस्थित प्रक्रिया और दस्तावेज़ सहायता।',
  processTitle:'संस्थान सहायता कैसे काम करती है',
  process:['कॉलेज, कोर्स और संबंधित विश्वविद्यालय या नियामक की पहचान करें।','जाँचें कि उस कोर्स के लिए कौन-सी संबद्धता या मंज़ूरी प्रक्रिया लागू है।','नवीनतम आधिकारिक सूची के अनुसार रिकॉर्ड व्यवस्थित करें।','संस्थान आवेदन जमा करता है; संबंधित प्राधिकरण उसकी जाँच और निर्णय करता है।'],
  services:['कॉलेज संबद्धता प्रक्रिया और दस्तावेज़ों की जानकारी','AICTE से जुड़े कागज़ात व्यवस्थित करने और प्रक्रिया समझने में मदद','अनुपालन और नवीनीकरण के दस्तावेज़ तैयार करने में सहायता','व्यवसाय दस्तावेज़ और परियोजना रिपोर्ट व्यवस्थित करने में मदद','दफ्तर के कंप्यूटर, प्रिंटर, वाई-फाई और नेटवर्क सहायता'],
  note:'संबद्धता और AICTE प्रक्रिया अलग हो सकती हैं; नियम कोर्स और संस्था के अनुसार जाँचें। EYEPEK प्रक्रिया व दस्तावेज़ों में सहायता करता है, मंज़ूरी का निर्णय विश्वविद्यालय या नियामक प्राधिकरण का होता है।',
 },
 'data-providing-services': {
  title:'डेटा उपलब्ध कराने और सूचना सेवाएँ',
  metaTitle:'कॉलेज, यूनिवर्सिटी, एडमिशन और बिज़नेस डेटा सेवाएँ | EYEPEK',
  description:'EYEPEK सार्वजनिक रूप से उपलब्ध या अधिकृत स्रोतों के आधार पर कॉलेज और यूनिवर्सिटी डेटा, कोर्स और एडमिशन जानकारी, कंपनी और बिज़नेस डेटा तथा मार्केट रिसर्च उपलब्ध कराने में सहायता करता है।',
  intro:'शिक्षा संस्थानों, विद्यार्थियों, व्यवसायों और संगठनों के लिए व्यवस्थित जानकारी और रिसर्च सहायता। अपनी ज़रूरत, क्षेत्र और फॉर्मेट बताएँ; काम शुरू होने से पहले उपलब्ध डेटा का दायरा स्पष्ट किया जाएगा।',
  processTitle:'डेटा उपलब्ध कराने की प्रक्रिया',
  process:[
    'डेटा का उद्देश्य, क्षेत्र, ज़रूरी जानकारी और पसंदीदा फॉर्मेट समझते हैं।',
    'उपयुक्त सार्वजनिक या अधिकृत स्रोत पहचानकर काम का दायरा और जाँच की तारीख तय करते हैं।',
    'माँगी गई जानकारी को व्यवस्थित करते हैं और जहाँ व्यावहारिक हो, स्रोत तथा बुनियादी जाँच नोट करते हैं।',
    'तय दायरे के अनुसार Excel, CSV, सूची या रिसर्च रिपोर्ट में जानकारी उपलब्ध कराते हैं।',
  ],
  services:[
    'कॉलेज और यूनिवर्सिटी डेटा: संस्थान की प्रोफाइल, आधिकारिक वेबसाइट, सार्वजनिक संपर्क माध्यम, स्थान, संस्थान का प्रकार और प्रकाशित कोर्स जानकारी',
    'कॉलेज की संबद्धता, मान्यता और स्थिति से जुड़ी सार्वजनिक या अधिकृत स्रोतों की जानकारी; आधिकारिक पुष्टि संबंधित संस्था से करें',
    'कोर्स और एडमिशन डेटा: कोर्स का नाम, अवधि, प्रकाशित पात्रता, प्रवेश प्रक्रिया, आवेदन लिंक, प्रकाशित फीस और घोषित तारीखें',
    'कंपनी और बिज़नेस डेटा: व्यवसाय की प्रोफाइल, सेक्टर, उत्पाद या सेवाएँ, आधिकारिक वेबसाइट, व्यावसायिक पता और सार्वजनिक संपर्क माध्यम',
    'मार्केट रिसर्च डेटा: उद्योग की जानकारी, सार्वजनिक स्रोतों पर आधारित प्रतिस्पर्धी विश्लेषण, मार्केट ट्रेंड, उत्पाद या सेवा तुलना और कीमतों का अध्ययन',
    'तय की गई आवश्यकता के अनुसार कस्टम डेटा संकलन, संस्थानों या व्यवसायों की श्रेणीबद्ध सूची और रिसर्च सारांश',
    'प्रोजेक्ट के दायरे के अनुसार Excel, CSV, व्यवस्थित सूची या संक्षिप्त रिसर्च रिपोर्ट में डेटा उपलब्ध कराना',
  ],
  faqs:[
    ['EYEPEK किस प्रकार का डेटा उपलब्ध कराता है?','EYEPEK कॉलेज और यूनिवर्सिटी डेटा, कोर्स और एडमिशन जानकारी, कंपनी और बिज़नेस डेटा तथा मार्केट रिसर्च संबंधी जानकारी पर काम कर सकता है। हर अनुरोध में उपलब्ध फ़ील्ड और कवरेज अलग से तय किए जाते हैं।'],
    ['क्या अपनी आवश्यकता के अनुसार कॉलेज या यूनिवर्सिटी की सूची मिल सकती है?','हाँ, संस्थान के प्रकार, कोर्स, क्षेत्र, यूनिवर्सिटी या अन्य सार्वजनिक मानदंडों के आधार पर सूची का दायरा तय किया जा सकता है। डेटा की उपलब्धता वैध रूप से इस्तेमाल किए जा सकने वाले स्रोतों पर निर्भर करेगी।'],
    ['क्या एडमिशन डेटा में फीस और अंतिम तारीखें शामिल हो सकती हैं?','जहाँ उपयुक्त स्रोत पर प्रकाशित जानकारी उपलब्ध हो, वहाँ फीस, पात्रता, आवेदन लिंक और घोषित तारीखें शामिल की जा सकती हैं। ये बदल सकती हैं, इसलिए निर्णय से पहले संबंधित संस्थान से पुष्टि करें।'],
    ['डेटा किस फॉर्मेट में मिलेगा?','ज़रूरत के अनुसार Excel, CSV, व्यवस्थित सूची या रिसर्च सारांश दिया जा सकता है। काम शुरू होने से पहले फ़ील्ड, फॉर्मेट और दायरा तय होगा।'],
    ['डेटा की सटीकता कैसे जाँची जाती है?','जहाँ संभव हो, स्रोत और जाँच की तारीख नोट की जा सकती है तथा बुनियादी समानता जाँच की जाती है। सार्वजनिक जानकारी बदल सकती है; महत्वपूर्ण जानकारी की पुष्टि मूल संस्थान या व्यवसाय से करें।'],
    ['क्या निजी या गोपनीय व्यक्तिगत जानकारी भी दी जाती है?','नहीं। यह सेवा केवल सार्वजनिक रूप से उपलब्ध या साझा करने के लिए अधिकृत जानकारी तक सीमित है। गोपनीय रिकॉर्ड, गैर-कानूनी तरीके से प्राप्त डेटा या निजी व्यक्तिगत संपर्क डेटाबेस उपलब्ध नहीं कराए जाते।'],
  ],
  note:'हर प्रोजेक्ट के लिए डेटा का दायरा, फ़ील्ड, स्रोत, जाँच की तारीख, उपयोग, फॉर्मेट और शुल्क पहले तय किए जाएँगे। जानकारी सार्वजनिक या अधिकृत स्रोतों से संकलित की जाती है; उपलब्धता और सटीकता अलग-अलग हो सकती है तथा विवरण बदल सकते हैं। एडमिशन, फीस, मान्यता, संबद्धता, कंपनी की स्थिति और अन्य महत्वपूर्ण तथ्यों की पुष्टि मूल संस्थान, व्यवसाय या सक्षम प्राधिकरण से करें। EYEPEK गोपनीय या गैर-कानूनी तरीके से प्राप्त व्यक्तिगत डेटा उपलब्ध नहीं कराता।',
 },
 'it-support': {
  title:'आईटी और कंप्यूटर सहायता सेवाएँ', metaTitle:'आईटी और कंप्यूटर सहायता सेवाएँ | EYEPEK',
  description:'कंप्यूटर, सॉफ्टवेयर, प्रिंटर, वाई-फाई, नेटवर्क, CCTV और रखरखाव से जुड़ी व्यावहारिक सहायता।',
  intro:'घर, पढ़ाई, दफ्तर और छोटे व्यवसायों के लिए तकनीकी मदद।',
  services:['कंप्यूटर और लैपटॉप की समस्या व मरम्मत सहायता','Windows और सॉफ्टवेयर इंस्टॉल करने में मदद','प्रिंटर सेटअप और समस्या समाधान','वाई-फाई, राउटर और लोकल नेटवर्क सेटअप','CCTV और सुरक्षा कैमरा इंस्टॉलेशन','सर्वर और दफ्तर के उपकरणों में सहायता','उपलब्धता के अनुसार रिमोट सहायता और रखरखाव'],
  note:'बुकिंग से पहले EYEPEK से उपलब्धता, विज़िट और कीमत की पुष्टि करें।',
 },
 'home-services': {
  title:'घरेलू रखरखाव सेवाएँ', metaTitle:'घरेलू रखरखाव सेवाएँ | EYEPEK',
  description:'प्लंबिंग, इलेक्ट्रीशियन, पंखा और लाइट फिटिंग, उपकरण इंस्टॉलेशन, AC और CCTV संबंधी घरेलू सहायता।',
  intro:'घर के रोज़मर्रा के रखरखाव और फिटिंग के कामों में मदद पाएँ।',
  services:['प्लंबिंग और सामान्य घरेलू रखरखाव','इलेक्ट्रीशियन, पंखा और लाइट फिटिंग','घरेलू उपकरण लगाना और मरम्मत सहायता','AC इंस्टॉलेशन और संबंधित रखरखाव','CCTV और घर के सुरक्षा कैमरे सेटअप'],
  note:'सेवा और तकनीशियन की उपलब्धता स्थान के अनुसार बदल सकती है। काम तय करने से पहले जानकारी और कीमत पक्की करें।',
 },
};

// Hindi fallback for visitors using the previous service URL.
serviceHindi['database-services'] = serviceHindi['data-providing-services'];


const relatedResources = {
  education: [
    { label: 'Course finder', to: '/course-finder' },
    { label: 'Admission document checklist', to: '/admission-checklist' },
    { label: 'College admission document guide', to: '/guides/college-admission-document-checklist' },
    { label: 'BBA admission guide', to: '/guides/bba-admission-guide' },
    { label: 'BCA admission guide', to: '/guides/bca-admission-guide' },
  ],
  'aicte-documentation': [
    { label: 'College renewal and compliance checklist', to: '/guides/college-renewal-compliance-checklist' },
    { label: 'College affiliation documentation guide', to: '/guides/college-affiliation-documentation' },
  ],
  'college-affiliation': [
    { label: 'College affiliation documentation guide', to: '/guides/college-affiliation-documentation' },
    { label: 'College affiliation document preparation', to: '/guides/college-affiliation-document-preparation' },
    { label: 'College renewal and compliance checklist', to: '/guides/college-renewal-compliance-checklist' },
  ],
};

const ServiceDetailPage = () => {
  const { serviceSlug } = useParams();
  const { language } = useLanguage();
  const t = (english, hindi) => language === 'hi' ? hindi : english;
  const service = servicePages[serviceSlug];
  const content = language === 'hi' ? (serviceHindi[serviceSlug] || service) : service;
  const enquiryService = {
    education: 'Education and admission guidance',
    'aicte-documentation': 'AICTE-related documentation support',
    'college-affiliation': 'College affiliation and university documentation support',
    'business-support': 'College affiliation and AICTE-related institutional documentation support',
    'online-tutoring': 'Online tutoring',
    'it-support': 'IT and computer support',
    'data-providing-services': 'Data providing and information services',
    'database-services': 'Data providing and information services',
    'home-services': 'Home services',
  }[serviceSlug] || 'General enquiry';

  useEffect(() => {
    if (!content) return;
    document.title = content.metaTitle;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', content.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `https://www.eyepek.com/services/${serviceSlug}`);

    let structuredData = document.querySelector('#eyepek-service-schema');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.id = 'eyepek-service-schema';
      structuredData.type = 'application/ld+json';
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: content.title,
      description: content.description,
      url: `https://www.eyepek.com/services/${serviceSlug}`,
      provider: {
        '@type': 'Organization',
        name: 'EYEPEK',
        url: 'https://www.eyepek.com/',
        telephone: '+91-7004374250',
        email: 'info.eyepek@gmail.com',
      },
      areaServed: { '@type': 'Country', name: 'India' },
    });

    if (content.faqs?.length) {
      let faqSchema = document.querySelector('#eyepek-service-faq-schema');
      if (!faqSchema) {
        faqSchema = document.createElement('script');
        faqSchema.id = 'eyepek-service-faq-schema';
        faqSchema.type = 'application/ld+json';
        document.head.appendChild(faqSchema);
      }
      faqSchema.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faqs.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      });
    }

    return () => {
      document.querySelector('#eyepek-service-schema')?.remove();
      document.querySelector('#eyepek-service-faq-schema')?.remove();
    };
  }, [content, serviceSlug]);

  if (!service) {
    return (
      <main className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-blue-950">{t("Service page not found","सेवा पेज नहीं मिला")}</h1>
        <p className="mt-4 text-slate-600">{t("Please browse our services or contact EYEPEK for guidance.","हमारी सेवाएँ देखें या मार्गदर्शन के लिए EYEPEK से संपर्क करें।")}</p>
        <Link to="/#national-services" className="mt-7 inline-flex rounded-xl bg-orange-500 px-6 py-3 font-bold text-white">{t("Browse services","सेवाएँ देखें")}</Link>
      </main>
    );
  }

  return (
    <main className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-white to-orange-50/60 text-slate-900">
      <section className="relative isolate overflow-hidden border-b border-blue-100 bg-[radial-gradient(circle_at_85%_15%,rgba(59,124,232,.16),transparent_30%),linear-gradient(135deg,#f4f8ff,#ffffff_60%,#fff8ee)] text-[#102b4e]">
        <div className="absolute -right-24 -top-28 h-80 w-80 rounded-full bg-orange-300/30 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-blue-300/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 md:px-10 md:py-16">
          <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-700">{t("EYEPEK · Services","EYEPEK · सेवाएँ")}</p>
          <h1 className="mt-5 max-w-4xl text-3xl font-extrabold leading-[1.12] text-[#102b4e] sm:text-4xl md:text-5xl">{content.title}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">{content.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to={`/contact?service=${encodeURIComponent(enquiryService)}`} className="inline-flex items-center gap-2 rounded-xl bg-[#f5a623] px-6 py-3 font-bold text-[#102b4e] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#ffb84d]">{t("Enquire now","पूछताछ करें")} <FaArrowRight aria-hidden="true" /></Link>
            <a href={`https://wa.me/917004374250?text=${encodeURIComponent('Hello EYEPEK, I need help with ' + content.title)}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-3 font-bold text-emerald-800 transition hover:bg-emerald-100">{t("WhatsApp enquiry","WhatsApp पूछताछ")}</a>
            <a href="tel:+917004374250" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3 font-bold text-blue-900 transition hover:bg-blue-50"><FaPhoneAlt aria-hidden="true" /> Call 7004374250</a>
            {serviceSlug === 'online-tutoring' && <Link to="/learning" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-6 py-3 font-bold text-blue-900 transition hover:bg-blue-50">{t("Open EYEPEK Learning","EYEPEK Learning खोलें")} <FaArrowRight aria-hidden="true" /></Link>}
          </div>
        </div>
      </section>

      {serviceSlug === 'data-providing-services' ? (
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 md:px-10" aria-label="Education and business data service illustration">
          <div className="overflow-hidden rounded-3xl border border-blue-100 bg-[#f4f8ff] p-5 shadow-lg sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">{t("Structured information services", "व्यवस्थित जानकारी सेवाएँ")}</p>
                <h2 className="mt-3 text-2xl font-black leading-tight text-[#183f78] sm:text-3xl">{t("Useful data. Clear sources. Practical research.", "उपयोगी डेटा। स्पष्ट स्रोत। व्यावहारिक रिसर्च।")}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">{t("Organised directories, course information and business research delivered in formats that are easy to review and use.", "आसानी से समझने और उपयोग करने योग्य फॉर्मेट में व्यवस्थित डायरेक्टरी, कोर्स की जानकारी और बिज़नेस रिसर्च।")}</p>
                <p className="mt-4 text-xs font-semibold text-slate-500">{t("Illustrative service categories — actual fields and coverage are agreed for each request.", "सेवा श्रेणियों का उदाहरण — वास्तविक डेटा फ़ील्ड और कवरेज हर अनुरोध के अनुसार तय होते हैं।")}</p>
              </div>
              <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div><p className="text-xs font-extrabold uppercase tracking-wide text-[#183f78]">{t("EYEPEK data workspace", "EYEPEK डेटा वर्कस्पेस")}</p><p className="mt-1 text-xs text-slate-500">{t("Information categories", "जानकारी की श्रेणियाँ")}</p></div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">{t("Organised data", "व्यवस्थित डेटा")}</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    [FaUniversity, "College & university data", "कॉलेज और यूनिवर्सिटी डेटा", "Institution profiles · programmes", "संस्थान प्रोफ़ाइल · प्रोग्राम"],
                    [FaFileAlt, "Course & admission data", "कोर्स और एडमिशन डेटा", "Eligibility · fees · application details", "पात्रता · फीस · आवेदन जानकारी"],
                    [FaClipboardCheck, "Company & business data", "कंपनी और बिज़नेस डेटा", "Business profiles · sectors · services", "बिज़नेस प्रोफ़ाइल · सेक्टर · सेवाएँ"],
                    [FaLaptopCode, "Market research", "मार्केट रिसर्च", "Industry trends · comparisons", "इंडस्ट्री ट्रेंड · तुलना"],
                  ].map(([Icon, en, hi, subEn, subHi]) => <div key={en} className="flex gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-[#2454b8]"><Icon aria-hidden="true" /></span>
                    <div className="min-w-0"><p className="text-sm font-extrabold text-[#183f78]">{t(en, hi)}</p><p className="mt-1 text-xs leading-5 text-slate-500">{t(subEn, subHi)}</p></div>
                  </div>)}
                </div>
                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
                  <div className="grid grid-cols-3 bg-[#123b72] px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-white sm:text-xs">
                    <span>{t("Data field", "डेटा फ़ील्ड")}</span><span>{t("Source", "स्रोत")}</span><span>{t("Format", "फॉर्मेट")}</span>
                  </div>
                  {[
                    [t("Institution profile", "संस्थान प्रोफ़ाइल"), t("Public / authorised", "सार्वजनिक / अधिकृत"), "Excel / CSV"],
                    [t("Course details", "कोर्स विवरण"), t("Official listing", "आधिकारिक सूची"), "Excel / CSV"],
                    [t("Business profile", "बिज़नेस प्रोफ़ाइल"), t("Public / authorised", "सार्वजनिक / अधिकृत"), t("Report / list", "रिपोर्ट / सूची")],
                  ].map((row) => <div key={row[0]} className="grid grid-cols-3 border-t border-slate-100 px-3 py-2.5 text-[10px] leading-4 text-slate-600 sm:text-xs"><span className="font-semibold text-slate-800">{row[0]}</span><span>{row[1]}</span><span>{row[2]}</span></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 md:px-10" aria-label="Service image">
          <div className="relative h-56 overflow-hidden rounded-3xl shadow-lg sm:h-72 md:h-80">
            <img
              src={serviceSlug === 'education'
                ? 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=85'
                : serviceSlug === 'aicte-documentation'
                  ? 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=85'
                  : serviceSlug === 'college-affiliation' || serviceSlug === 'business-support'
                    ? 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=85'
                    : serviceSlug === 'it-support'
                      ? 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=85'
                      : 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1800&q=85'}
              alt={serviceSlug === 'education' ? 'Students learning together on a college campus' : serviceSlug === 'aicte-documentation' ? 'Professional reviewing institutional documentation' : 'Modern college campus building'}
              className="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              width="1800"
              height="900"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071a33]/55 via-transparent to-transparent" />
            <p className="absolute bottom-5 left-5 max-w-xl text-xl font-extrabold text-white drop-shadow sm:bottom-7 sm:left-7 sm:text-2xl">{t("Guidance that helps you take the next step", "आपके अगले कदम के लिए सही मार्गदर्शन")}</p>
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1.35fr_0.65fr] md:px-10 md:py-16">
        <div className="min-w-0">
          <div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">{t("Practical support, clear next steps","व्यावहारिक सहायता, स्पष्ट अगले कदम")}</p>
            <h2 className="mt-3 text-2xl font-extrabold text-blue-950 sm:text-3xl">{t("What EYEPEK can help you with","EYEPEK किन कामों में मदद कर सकता है")}</h2>
            <p className="mt-4 leading-7 text-slate-600">{content.description}</p>
          </div>
          {content.faqs?.length > 0 && (
            <section className="mt-8 rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8" aria-labelledby="service-faq-heading">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">{t("Helpful answers","उपयोगी जवाब")}</p>
              <h2 id="service-faq-heading" className="mt-2 text-2xl font-extrabold text-blue-950">{t("Frequently asked questions","अक्सर पूछे जाने वाले सवाल")}</h2>
              <div className="mt-4 space-y-3">
                {content.faqs.map(([question, answer]) => (
                  <details key={question} className="rounded-xl border border-blue-100 bg-[#f8fbff] p-4">
                    <summary className="cursor-pointer font-bold leading-6 text-blue-950">{question}</summary>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
          {content.process?.length > 0 && (
            <section className="mt-8 rounded-3xl border border-blue-100 bg-[#f5f9ff] p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-orange-700">{t("Simple 4-step process","चार आसान चरण")}</p>
              <h2 className="mt-2 text-xl font-extrabold text-blue-950">{content.processTitle}</h2>
              <ol className="mt-5 grid gap-4 sm:grid-cols-2">
                {content.process.map((step, index) => (
                  <li key={step} className="flex gap-3 rounded-xl border border-blue-100 bg-white p-4 text-sm leading-6 text-slate-700">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#173f70] font-bold text-white">{index + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {content.services.map((item) => (
              <li key={item} className="flex h-full gap-3 rounded-2xl border border-blue-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <FaCheckCircle className="mt-1 shrink-0 text-orange-500" aria-hidden="true" />
                <span className="text-sm leading-6 text-slate-700">{item}</span>
              </li>
            ))}
          </ul>
          {['education', 'aicte-documentation', 'college-affiliation'].includes(serviceSlug) && (
            <nav aria-label="Related EYEPEK core services" className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <h2 className="text-lg font-extrabold text-blue-950">{t("Explore our other core services", "हमारी अन्य मुख्य सेवाएँ देखें")}</h2>
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-bold">
                <Link className="text-blue-800 underline-offset-4 hover:underline" to="/services/education">Admission & Career Guidance</Link>
                <Link className="text-blue-800 underline-offset-4 hover:underline" to="/services/aicte-documentation">AICTE Documentation Support</Link>
                <Link className="text-blue-800 underline-offset-4 hover:underline" to="/services/college-affiliation">College Affiliation Support</Link>
              </div>
            </nav>
          )}

          {relatedResources[serviceSlug]?.length > 0 && (
            <nav className="mt-7 rounded-2xl border border-blue-100 bg-white p-5" aria-labelledby="related-resources-heading">
              <h2 id="related-resources-heading" className="text-lg font-extrabold text-blue-950">{t("Helpful guides and next steps", "उपयोगी गाइड और अगले कदम")}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{t("Use these EYEPEK resources to prepare questions and organise information. Always confirm current requirements with the relevant institution or authority.", "इन EYEPEK संसाधनों से सवाल तैयार करें और जानकारी व्यवस्थित करें। वर्तमान आवश्यकताओं की पुष्टि संबंधित संस्थान या प्राधिकरण से करें।")}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {relatedResources[serviceSlug].map((resource) => (
                  <li key={resource.to}>
                    <Link className="inline-flex items-center gap-2 text-sm font-bold text-blue-800 underline-offset-4 hover:underline" to={resource.to}>
                      {resource.label} <FaArrowRight aria-hidden="true" className="text-xs" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {['aicte-documentation', 'college-affiliation'].includes(serviceSlug) && (
            <section className="mt-7 rounded-2xl border border-blue-100 bg-[#f5f9ff] p-5" aria-labelledby="official-reference-heading">
              <h2 id="official-reference-heading" className="text-lg font-extrabold text-blue-950">{t("Official sources to check","आधिकारिक स्रोतों से जाँचें")}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{t("Use the current notice, handbook and checklist published by the responsible authority for the institution, programme and academic session. These references are starting points, not a substitute for the latest applicable instructions.","संस्थान, कोर्स और शैक्षणिक सत्र के लिए संबंधित प्राधिकरण की नवीनतम सूचना, हैंडबुक और चेकलिस्ट देखें। ये लिंक केवल शुरुआत के लिए हैं; नवीनतम लागू निर्देशों की जगह नहीं लेते।")}</p>
              <ul className="mt-3 space-y-2 text-sm font-semibold">
                {serviceSlug === 'aicte-documentation' && <li><a className="text-blue-800 underline underline-offset-4 hover:text-orange-700" href="https://www.aicte-india.org/" target="_blank" rel="noreferrer">AICTE – official website and notices ↗</a></li>}
                {serviceSlug === 'college-affiliation' && <li><a className="text-blue-800 underline underline-offset-4 hover:text-orange-700" href="https://www.ugc.gov.in/regulations/UGC_Regulations_college" target="_blank" rel="noreferrer">UGC – regulations for colleges and affiliation ↗</a></li>}
                <li><a className="text-blue-800 underline underline-offset-4 hover:text-orange-700" href="https://www.ugc.gov.in/" target="_blank" rel="noreferrer">University Grants Commission (UGC) ↗</a></li>
              </ul>
            </section>
          )}
          <div className="mt-7 rounded-2xl border border-orange-200 bg-orange-50 p-5"><p className="text-xs font-extrabold uppercase tracking-wider text-orange-800">{t("Important information","महत्वपूर्ण जानकारी")}</p><p className="mt-2 text-sm leading-6 text-slate-700">{content.note}</p></div>
        </div>

        <aside className="h-fit rounded-3xl border border-blue-100 bg-white p-7 shadow-xl shadow-blue-950/5 md:sticky md:top-24">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-orange-700">{t("Need help?","मदद चाहिए?")}</p>
          <h2 className="mt-3 text-2xl font-extrabold text-blue-950">{t("Talk to EYEPEK","EYEPEK से बात करें")}</h2>
          <p className="mt-3 leading-7 text-slate-600">{t("Share a few details about your requirement. We will help clarify the next step, documents, availability and estimated charges before you proceed.","अपनी ज़रूरत की जानकारी दें। आगे बढ़ने से पहले हम अगले कदम, दस्तावेज़, उपलब्धता और अनुमानित शुल्क समझने में मदद करेंगे।")}</p><div className="mt-5 space-y-3 rounded-2xl bg-blue-50 p-4 text-sm text-blue-950"><p className="flex gap-2"><FaCheckCircle className="mt-0.5 shrink-0 text-orange-500"/> {t("Clear communication and practical guidance","स्पष्ट बातचीत और उपयोगी मार्गदर्शन")}</p><p className="flex gap-2"><FaCheckCircle className="mt-0.5 shrink-0 text-orange-500"/> {t("Confirm scope and charges before work","काम से पहले सेवा और शुल्क की पुष्टि")}</p><p className="flex gap-2"><FaCheckCircle className="mt-0.5 shrink-0 text-orange-500"/> {t("No guarantee of third-party approvals or admission","प्रवेश या बाहरी मंज़ूरी की गारंटी नहीं")}</p></div>
          <a href="tel:+917004374250" className="mt-6 block rounded-xl bg-blue-950 px-5 py-3.5 text-center font-bold text-white transition hover:bg-blue-800">{t("Call +91 70043 74250","+91 70043 74250 पर कॉल करें")}</a>
          <a href="https://wa.me/917004374250" className="mt-3 block rounded-xl border border-green-200 bg-green-50 px-5 py-3.5 text-center font-bold text-green-800 transition hover:bg-green-100">{t("WhatsApp EYEPEK","EYEPEK को WhatsApp करें")}</a>
          <a href="mailto:info.eyepek@gmail.com" className="mt-3 block break-words rounded-xl border border-slate-200 px-5 py-3.5 text-center font-bold text-blue-900 transition hover:bg-blue-50">info.eyepek@gmail.com</a>
          <Link to="/#national-services" className="mt-6 inline-flex items-center gap-2 font-bold text-blue-900 hover:text-orange-600">{t("View all services","सभी सेवाएँ देखें")} <FaArrowRight aria-hidden="true" /></Link>
        </aside>
      </section>
    </main>
  );
};

export default ServiceDetailPage;
