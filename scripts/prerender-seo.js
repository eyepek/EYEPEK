import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const sitemapPath = path.join(dist, 'sitemap.xml');
const basePath = path.join(dist, 'index.html');

const services = {
  '/services/education': {
    title: 'College Admission & Course Guidance Services | EYEPEK',
    description: 'Get independent college admission guidance, course selection help, eligibility questions and admission document checklists for BBA, BCA, MBA, MCA and nursing courses.',
    h1: 'College Admission & Course Guidance',
    intro: 'Make informed education decisions with practical guidance on course options, college shortlisting, admission steps and document preparation. EYEPEK helps students and families organise the questions they should ask before applying.',
    points: ['Course selection and career pathway discussions', 'College shortlisting and programme comparison questions', 'Eligibility, admission steps and document checklist guidance', 'BBA, BCA, MBA, MCA, ANM, GNM and B.Sc. Nursing information'],
    related: ['/course-finder', '/admission-checklist', '/guides']
  },
  '/services/aicte-documentation': {
    title: 'AICTE Documentation & Compliance Support | EYEPEK',
    description: 'Independent guidance for applicable AICTE documentation, institutional records, compliance preparation and renewal paperwork. Approval decisions remain with AICTE.',
    h1: 'AICTE Documentation & Compliance Support',
    intro: 'Support colleges and educational institutions with understanding applicable AICTE processes, organising institutional records and preparing documentation for internal review.',
    points: ['AICTE-related document checklist guidance using current official notices', 'Organisation of faculty, infrastructure and institutional records', 'Declarations, policies, proceedings and supporting document preparation', 'Compliance and renewal paperwork readiness'],
    related: ['/services/college-affiliation', '/guides/college-renewal-compliance-checklist']
  },
  '/services/college-affiliation': {
    title: 'College Affiliation & University Documentation Support | EYEPEK',
    description: 'Get independent guidance for college affiliation processes, university documentation, continuation of affiliation, institutional records and compliance preparation.',
    h1: 'College Affiliation & University Documentation Support',
    intro: 'Organise the process and paperwork involved in college affiliation and university coordination. Requirements vary by university, programme and academic session, so the current official checklist must always be followed.',
    points: ['Affiliation and continuation-of-affiliation process guidance', 'Governing body, faculty and institutional record organisation', 'Land, building, infrastructure and facility documentation guidance', 'Inspection-readiness, compliance and renewal paperwork'],
    related: ['/services/aicte-documentation', '/services/business-support', '/guides/college-affiliation-documentation']
  },
  '/services/data-providing-services': {
    title: 'College, University, Course, Business Data & Market Research | EYEPEK',
    description: 'Request college and university directories, course and admission information, company and business profiles, and market research compiled from public or authorised sources.',
    h1: 'College, University, Course & Business Data Services',
    intro: 'EYEPEK compiles structured information for education providers, students, businesses and organisations. Share the data purpose, coverage, fields and preferred delivery format so the scope can be confirmed before work begins.',
    points: ['College and university profiles, directories and published programme information', 'Course and admission details, eligibility, application links and published fees', 'Company and business profiles, sectors, services and public contact channels', 'Market research, competitor mapping, industry trends and product comparisons', 'Excel, CSV, structured lists and research summaries'],
    related: ['/services/education', '/services/business-support', '/contact']
  },
  '/services/business-support': {
    title: 'College Establishment, Affiliation & Institutional Documentation | EYEPEK',
    description: 'Independent process guidance for college establishment documentation, university affiliation, AICTE-related paperwork, institutional compliance and renewal records.',
    h1: 'College & Institutional Documentation Support',
    intro: 'EYEPEK helps institutions organise complex documentation tasks into clear checklists and manageable steps. The applicable rules depend on the course, institution type, university and competent authority.',
    points: ['Institutional and governing body document organisation', 'Affiliation and continuation paperwork guidance', 'Applicable AICTE documentation and compliance preparation', 'Faculty, infrastructure, land and building record checklists', 'Renewal and inspection-readiness document support'],
    related: ['/services/college-affiliation', '/services/aicte-documentation']
  },
  '/services/online-tutoring': {
    title: 'Online Tutoring & Learning Support Enquiries | EYEPEK',
    description: 'Enquire about online tutoring, school and college subjects, computer and programming learning, and tutor onboarding with EYEPEK.',
    h1: 'Online Tutoring & Learning Support',
    intro: 'Explore tutoring enquiries for school, college, computer and programming subjects. EYEPEK can confirm current tutor availability, session format and arrangements when you contact the team.',
    points: ['School and college subject tutoring enquiries', 'Computer fundamentals and programming learning', 'One-to-one and small-group learning enquiries', 'Tutor onboarding and teaching-profile enquiries'],
    related: ['/contact']
  },
  '/services/it-support': {
    title: 'Computer, Laptop & IT Support Services | EYEPEK',
    description: 'Computer and laptop troubleshooting, Windows and software installation, printer support, Wi-Fi, networking, CCTV, server and remote IT support.',
    h1: 'Computer, Laptop & IT Support Services',
    intro: 'Practical technical support enquiries for home users, students, offices and small businesses. Contact EYEPEK to confirm the available service, scope, timing and charges before booking.',
    points: ['Computer and laptop troubleshooting', 'Windows installation and software configuration', 'Printer setup, scanning and troubleshooting', 'Wi-Fi, LAN, networking and CCTV support', 'Server, remote support and annual maintenance enquiries'],
    related: ['/contact']
  },
  '/services/home-services': {
    title: 'Home Maintenance & Installation Enquiries | EYEPEK',
    description: 'Enquire about home maintenance, plumbing, electrical work, appliance installation, AC support and CCTV setup with EYEPEK.',
    h1: 'Home Maintenance & Installation Services',
    intro: 'Share the type of home maintenance or installation work you need. EYEPEK can help confirm service coverage, technician availability, visit arrangements and an estimate before scheduling.',
    points: ['Plumbing and routine household maintenance', 'Electrical work, fan and light fitting', 'Appliance installation and repair coordination', 'AC maintenance and CCTV installation enquiries'],
    related: ['/contact']
  }
};

const guides = {
  'bca-admission-guide': ['BCA Admission: Eligibility & Documents', 'A practical checklist for students comparing BCA programmes, checking eligibility, preparing admission documents and confirming fees and course details.'],
  'bba-admission-guide': ['BBA Admission: Eligibility & Documents', 'A practical guide to checking BBA eligibility, programme structure, fees, documents and admission steps.'],
  'mba-admission-guide': ['MBA Admission: Requirements & Documents', 'Understand the key questions to ask about MBA eligibility, entrance tests, specialisations, fees and admission documents.'],
  'mca-admission-guide': ['MCA Admission: Eligibility & Documents', 'A practical checklist for comparing MCA programmes and confirming academic eligibility, subject requirements and admission steps.'],
  'anm-admission-guide': ['ANM Admission: Eligibility & Documents', 'Questions to ask before applying for ANM, including eligibility, approved intake, clinical training and documents.'],
  'gnm-admission-guide': ['GNM Admission: Eligibility & Documents', 'A practical guide to checking GNM eligibility, nursing college recognition, clinical training, fees and admission documents.'],
  'bsc-nursing-admission-guide': ['B.Sc. Nursing Admission Guide', 'Learn what to verify about B.Sc. Nursing eligibility, science subjects, entrance tests, clinical facilities and admission documents.'],
  'college-affiliation-documentation': ['College Affiliation Documents Checklist', 'Understand how to organise college affiliation paperwork, institutional records and supporting documents before submitting them to the relevant authority.'],
  'college-affiliation-document-preparation': ['College Affiliation Document Preparation', 'A practical approach to preparing, checking and organising college affiliation records against the latest official university checklist.'],
  'college-renewal-compliance-checklist': ['College Renewal & Compliance Checklist', 'A practical way for educational institutions to organise renewal records, compliance evidence, faculty files and submission deadlines.'],
  'college-admission-document-checklist': ['College Admission Documents Checklist', 'Prepare for college applications by checking common admission documents and confirming the exact requirements with the institution.'],
  'computer-laptop-troubleshooting-first-checks': ['Computer & Laptop Troubleshooting: Safe First Checks', 'Simple and safe first checks for common computer and laptop problems, software errors, Wi-Fi issues and printer problems.'],
  'computer-printer-wifi-support-checklist': ['Computer, Printer & Wi-Fi Support Checklist', 'A practical checklist for identifying common computer, printer and Wi-Fi issues before requesting technical support.'],
  'printer-not-printing-checklist': ['Printer Not Printing: Troubleshooting Checklist', 'Check common printer power, paper, ink, connection, driver and print-queue issues before arranging repair support.'],
  'wifi-not-working-home-office-checklist': ['Wi-Fi Not Working: Home & Office Checklist', 'Check router power, device connectivity, network settings and service outages when Wi-Fi stops working at home or in an office.']
};

const general = {
  '/': {
    title: 'College Admission, AICTE & Affiliation Support | EYEPEK',
    description: 'EYEPEK provides independent college admission guidance, AICTE-related documentation support, college affiliation guidance and education data services.',
    h1: 'College Admission. AICTE Support. College Affiliation.',
    intro: 'EYEPEK provides three clearly defined education services: student admission and course guidance; independent AICTE-related documentation support where applicable; and college affiliation and university documentation guidance. We also provide structured college, university, course, business and market research data services.',
    points: ['Admission and career guidance: course selection, college shortlisting, eligibility questions, application steps and document checklists for BBA, BCA, MBA, MCA and nursing programmes.', 'AICTE documentation support: guidance on applicable process requirements, institutional records, document indexing, compliance preparation and renewal paperwork. EYEPEK is independent support, not AICTE.', 'College affiliation support: university affiliation and continuation process guidance, institutional record organisation, faculty and infrastructure documentation preparation, and inspection-readiness support.', 'Education and business data services: college and university data, course and admission information, company and business data, and market research from public or authorised sources.'],
    related: Object.keys(services)
  },
  '/about': {
    title: 'About EYEPEK | Education & Institutional Support',
    description: 'Learn about EYEPEK’s independent education guidance, institutional documentation support and technology services.',
    h1: 'About EYEPEK',
    intro: 'EYEPEK is an independent education and technology services guidance provider. We focus on clear communication, organised information and practical next steps.',
    points: ['Student admission and course guidance', 'Institutional documentation and process support', 'Education data and market research services', 'Technology and IT support enquiries'],
    related: ['/services/education', '/services/aicte-documentation', '/services/college-affiliation', '/services/data-providing-services']
  },
  '/contact': {
    title: 'Contact EYEPEK | Admission, AICTE, Affiliation & Data Enquiries',
    description: 'Contact EYEPEK for college admission guidance, AICTE documentation, college affiliation, education data, business data and market research enquiries.',
    h1: 'Contact EYEPEK',
    intro: 'Tell us whether your enquiry is about student admission, institutional documentation, college affiliation, education data, business information or market research.',
    points: ['Describe your requirement and the service you need', 'Share the relevant course, institution or data scope', 'Ask about availability, process, format and charges'],
    related: Object.keys(services)
  },
  '/guides': {
    title: 'College Admission, Affiliation & IT Support Guides | EYEPEK',
    description: 'Practical guides and checklists for college admissions, course eligibility, affiliation documentation, institutional compliance and IT troubleshooting.',
    h1: 'EYEPEK Guides & Checklists',
    intro: 'Use these practical guides to prepare questions, organise documents and understand common steps. Always verify current requirements with the relevant institution or authority.',
    points: ['Course and admission guides', 'College affiliation and renewal checklists', 'Computer, printer and Wi-Fi troubleshooting guides'],
    related: ['/services/education', '/services/college-affiliation', '/services/aicte-documentation']
  },
  '/admission-checklist': {
    title: 'College Admission Document Checklist | EYEPEK',
    description: 'Review common college admission documents and learn how to confirm the latest course-specific checklist with your institution.',
    h1: 'College Admission Document Checklist',
    intro: 'Admission documents vary by institution, course and applicant category. Use this checklist as a starting point and confirm the exact requirements before applying.',
    points: ['Previous academic marksheets and certificates', 'Identity, photographs and address details where required', 'Migration, transfer, category or entrance documents where applicable', 'Application form, fee receipt and institution acknowledgement'],
    related: ['/services/education', '/guides']
  },
  '/course-finder': {
    title: 'Course Finder | BBA, BCA, MBA, MCA & Nursing Guidance | EYEPEK',
    description: 'Explore BBA, BCA, MBA, MCA and nursing course information and get guidance on eligibility, college options and admission steps.',
    h1: 'Find a Course That Fits Your Goals',
    intro: 'Compare course options, understand common eligibility questions and prepare a shortlist of institutions to contact for current admission details.',
    points: ['BBA and BCA undergraduate programmes', 'MBA and MCA postgraduate programmes', 'ANM, GNM and B.Sc. Nursing course enquiries', 'Confirm current eligibility, fees and admission dates with each institution'],
    related: ['/services/education', '/admission-checklist']
  }
};

function escapeHtml(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

function officialReferences(route) {
  const references = {
    '/': [
      ['AICTE Approval Process Handbook 2024–2027', 'https://www.aicte.gov.in/sites/default/files/APH%20Final.pdf'],
      ['UGC regulations for colleges', 'https://www.ugc.gov.in/regulations/UGC_Regulations_college']
    ],
    '/services/aicte-documentation': [
      ['AICTE Approval Process Handbook 2024–2027 (official PDF)', 'https://www.aicte.gov.in/sites/default/files/APH%20Final.pdf'],
      ['AICTE official website and current notices', 'https://www.aicte.gov.in/']
    ],
    '/services/college-affiliation': [
      ['UGC regulations for colleges, including affiliation regulations', 'https://www.ugc.gov.in/regulations/UGC_Regulations_college'],
      ['UGC regulations and current notifications', 'https://www.ugc.gov.in/regulations/']
    ]
  };
  const items = references[route];
  if (!items) return '';
  return '<section><h2>Official reference sources</h2><p>Use these primary sources to verify the rules and notices that apply to the institution, programme and academic session. The applicable university or regulator remains the final source for current instructions.</p><ul>' +
    items.map(([label, href]) => '<li><a href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(label) + '</a></li>').join('') +
    '</ul></section>';
}

function priorityGuidance(route) {
  const sections = {
    '/': [
      ['Three core education services', ['Admission and career guidance for students: understand course options, college shortlisting, eligibility questions, application steps and document preparation.', 'AICTE-related documentation support for institutions where applicable: organise institutional records, review current process requirements and prepare compliance documentation for internal checking. EYEPEK is not AICTE and does not grant approvals.', 'College affiliation and university documentation guidance: understand the applicable university process, organise institutional records and prepare for review using the current official checklist. Final decisions remain with the university or competent authority.']],
      ['Additional information services', ['College and university data, course and admission information, company and business data, and market research using public or authorised sources.', 'Online tutoring, IT support and other service enquiries can be explored through the relevant EYEPEK service pages.']],
      ['Before you proceed', ['Eligibility, applicability, documents, fees, dates and official decisions vary by institution, programme and academic session. Confirm current requirements with the relevant institution or authority. EYEPEK provides independent guidance and documentation support; it does not guarantee admission, affiliation or regulatory approval.']]
    ],
    '/services/education': [
      ['A practical admission journey', ['Choose a course and shortlist institutions based on the subject, learning format and future plans.', 'Check each institution’s current eligibility rules, selection method, application window and published fee schedule.', 'Complete the official application and keep its acknowledgement and payment receipt.', 'Track communications and confirm document verification, offer conditions and joining instructions directly with the institution.']],
      ['Documents to prepare for checking', ['Recent academic marksheets and certificates relevant to the course.', 'Identity and recent photographs, if requested by the institution.', 'Transfer, migration, category or entrance-test records where applicable.', 'Any course-specific declarations or certificates listed in the institution’s current admission notice.']],
      ['Before applying', ['Eligibility, accepted subjects, entrance requirements, dates and fees differ by course and institution. Treat this as a preparation list, not a universal rule; verify every item in the current official admission notice.']]
    ],
    '/services/aicte-documentation': [
      ['A careful documentation workflow', ['Identify the institution type, programme and exact regulatory process before preparing any file.', 'Read the latest applicable AICTE Approval Process Handbook, public notices and portal instructions for the relevant academic year.', 'Before admission or institutional claims are relied on, independently verify the institution and the specific programme or course against applicable official AICTE records and the affiliating university. A marketing claim, partnership or third-party listing is not proof of approval.', 'Map each applicable requirement to the institution’s own records and identify missing, outdated or inconsistent evidence.', 'Prepare an internal document index and quality check; the institution submits through the official channel and the competent authority decides.']],
      ['Records that may need review', ['Institutional and governance records, where applicable.', 'Faculty details and supporting records required by the current process.', 'Infrastructure, facilities and other evidence specifically requested in the applicable handbook or notice.', 'Declarations, undertakings, policies and payment or application records only where the official process calls for them.']],
      ['Important regulatory note', ['AICTE applicability and required evidence depend on the institution, programme and current rules. EYEPEK is independent documentation support, not AICTE or an approval authority. Confirm every requirement and deadline from AICTE’s current official publications.']]
    ],
    '/services/college-affiliation': [
      ['A practical affiliation preparation sequence', ['Identify the affiliating university, programme, institution category and academic session.', 'Obtain the latest official affiliation or continuation notice and checklist from that university.', 'Create a requirement-by-requirement evidence index and assign responsibility for each record.', 'Check completeness and consistency before the institution submits; the university or competent authority conducts review and decides.']],
      ['Illustrative institutional records', ['Governance and governing-body records, where required.', 'Faculty qualifications, appointments and workload records, as applicable.', 'Land, building, safety, infrastructure and facility evidence where required by the current rules.', 'Policies, proceedings, declarations, inspection responses and previous affiliation records where requested.']],
      ['Verify before preparing', ['There is no single universal affiliation checklist. Requirements, formats, eligibility, fees and timelines vary by university, programme and session. Use the latest written instructions from the relevant university and competent authority.']]
    ]
  };
  const selected = sections[route];
  if (!selected) return '';
  return selected.map(([heading, items]) => '<section><h2>' + escapeHtml(heading) + '</h2><ul>' + items.map((item) => '<li>' + escapeHtml(item) + '</li>').join('') + '</ul></section>').join('');
}

function staticBody(page, pathName) {
  const links = (page.related || []).slice(0, 6).map((href) => {
    const label = href === '/contact' ? 'Contact EYEPEK' : href.split('/').filter(Boolean).pop().replaceAll('-', ' ');
    return '<li><a href="' + href + '">' + escapeHtml(label) + '</a></li>';
  }).join('');
  const points = (page.points || []).map((point) => '<li>' + escapeHtml(point) + '</li>').join('');
  return '<main><article><h1>' + escapeHtml(page.h1) + '</h1><p>' + escapeHtml(page.intro) + '</p><h2>How EYEPEK can help</h2><ul>' + points + '</ul>' + priorityGuidance(pathName) + officialReferences(pathName) + '<h2>Important information</h2><p>Requirements, availability, eligibility, fees, dates and official decisions can vary. Check the latest information with the relevant institution, business or competent authority before relying on it. EYEPEK provides independent guidance and information support; it does not issue regulatory approvals or guarantee admission or affiliation.</p><h2>Related information</h2><ul>' + links + '</ul><p>For a tailored enquiry, <a href="/contact">contact EYEPEK</a> and describe the service or information you need.</p></article></main>';
}

function guidePage(slug) {
  const [title, description] = guides[slug] || [slug.replaceAll('-', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()), 'A practical information guide from EYEPEK.'];
  return {
    title: title + ' | EYEPEK Guides',
    description,
    h1: title,
    intro: description + ' Check the latest official requirements and details before applying or making a decision.',
    points: ['Confirm current eligibility, rules and requirements with the relevant institution or authority.', 'Prepare the documents and information listed in the latest official checklist.', 'Check current fees, dates, recognition and written terms before making a payment or submitting an application.'],
    related: ['/guides', '/services/education', '/services/college-affiliation', '/contact']
  };
}

function buildPage(baseHtml, route) {
  const page = services[route] || general[route] || (route.startsWith('/guides/') ? guidePage(route.split('/').pop()) : null);
  if (!page) return null;
  const canonical = 'https://www.eyepek.com' + (route === '/' ? '/' : route);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const htmlBody = staticBody(page, route);
  const schema = {
    '@context': 'https://schema.org',
    '@type': route.startsWith('/services/') ? 'Service' : route.startsWith('/guides/') ? 'Article' : 'WebPage',
    name: page.h1,
    headline: page.h1,
    description: page.description,
    url: canonical,
    provider: { '@type': 'Organization', name: 'EYEPEK', url: 'https://www.eyepek.com/' },
    publisher: { '@type': 'Organization', name: 'EYEPEK', url: 'https://www.eyepek.com/' }
  };
  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '<title>' + title + '</title>')
    .replace(/<meta name="description" content="[^"]*"\s*\/>/i, '<meta name="description" content="' + description + '" />')
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, '<link rel="canonical" href="' + canonical + '" />')
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/i, '<meta property="og:title" content="' + title + '" />')
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/i, '<meta property="og:description" content="' + description + '" />')
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/i, '<meta property="og:url" content="' + canonical + '" />')
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/i, '<meta name="twitter:title" content="' + title + '" />')
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/i, '<meta name="twitter:description" content="' + description + '" />')
    .replace(/<div id="root">[\s\S]*?<\/div>/i, '<div id="root">' + htmlBody + '</div>');
  const schemaScript = '<script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<', '\\u003c') + '</script>';
  html = html.replace('</head>', schemaScript + '\n  </head>');
  return html;
}

if (!fs.existsSync(basePath)) throw new Error('Vite build output is missing: ' + basePath);
const baseHtml = fs.readFileSync(basePath, 'utf8');
const sitemap = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';
const routes = new Set(['/']);
for (const match of sitemap.matchAll(/<loc>https:\/\/www\.eyepek\.com([^<]*)<\/loc>/g)) {
  routes.add(match[1] || '/');
}
for (const route of [...Object.keys(services), ...Object.keys(general), ...[...Object.keys(guides)].map((slug) => '/guides/' + slug)]) routes.add(route);

let generated = 0;
for (const route of routes) {
  const html = buildPage(baseHtml, route);
  if (!html) continue;
  const output = route === '/' ? basePath : path.join(dist, route.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, html);
  generated += 1;
}
console.log('Generated SEO-ready static HTML for ' + generated + ' EYEPEK routes.');
