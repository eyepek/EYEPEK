import React from 'react';
import { FaUniversity, FaFileAlt, FaGraduationCap, FaTools, FaArrowRight, FaUserGraduate, FaBuilding, FaLaptop, FaClipboardList, FaComments, FaCheckCircle } from 'react-icons/fa';
import { courses } from '../courses';
import { useLanguage } from '../LanguageContext';

const courseGuideSlugs = { BBA: 'bba-admission-guide', BCA: 'bca-admission-guide', MBA: 'mba-admission-guide', MCA: 'mca-admission-guide', ANM: 'anm-admission-guide', GNM: 'gnm-admission-guide', 'B.Sc. (Nursing)': 'bsc-nursing-admission-guide' };

const highlights = [
  {
    number: '01',
    title: 'Tell us what you need', titleHi: 'अपनी ज़रूरत बताएँ',
    description: 'Whether it is education guidance, college documentation, IT help, or a business requirement, start by sharing what you are looking for.', descriptionHi: 'शिक्षा, कॉलेज के दस्तावेज़, आईटी या व्यवसाय—बताएँ कि आपको किस मदद की ज़रूरत है।',
    color: 'border-orange-500',
    accent: 'bg-orange-500',
    href: '#national-services',
    linkLabel: 'Explore our services', linkLabelHi: 'हमारी सेवाएँ देखें',
  },
  {
    number: '02',
    title: 'Get clear, practical guidance', titleHi: 'स्पष्ट और उपयोगी मार्गदर्शन पाएँ',
    description: 'Understand the available options, important requirements, documents, and the next steps before you move ahead.', descriptionHi: 'आगे बढ़ने से पहले विकल्प, ज़रूरी शर्तें, दस्तावेज़ और अगले कदम समझें।',
    color: 'border-red-600',
    accent: 'bg-red-600',
    href: '/contact',
    linkLabel: 'Talk to our team', linkLabelHi: 'हमारी टीम से बात करें',
  },
  {
    number: '03',
    title: 'Move forward with confidence', titleHi: 'आत्मविश्वास से आगे बढ़ें',
    description: 'Get support shaped around your needs, with clear communication and a practical way forward.', descriptionHi: 'अपनी ज़रूरत के मुताबिक सहायता और आगे बढ़ने का व्यावहारिक रास्ता पाएँ।',
    color: 'border-blue-700',
    accent: 'bg-blue-700',
    href: '/contact',
    linkLabel: 'Get in touch', linkLabelHi: 'संपर्क करें',
  },
];

const serviceCategories = [
  {
    number: '01',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Students studying together on campus',
    title: 'Admissions & Documents Support', titleHi: 'प्रवेश और दस्तावेज़ सहायता',
    slug: 'education',
    label: 'For students', labelHi: 'छात्रों के लिए',
    description: 'Guidance from course selection and admission steps to getting documents ready.', descriptionHi: 'कोर्स चुनने, प्रवेश प्रक्रिया समझने और दस्तावेज़ तैयार करने में मार्गदर्शन।',
    includes: ['Admission steps and document checklists', 'Course and career guidance', 'BBA, BCA, MBA, MCA and nursing options'], includesHi: ['प्रवेश के चरण और दस्तावेज़ चेकलिस्ट', 'कोर्स और करियर मार्गदर्शन', 'BBA, BCA, MBA, MCA और नर्सिंग विकल्प'],
    color: 'border-blue-700',
  },
  {
    number: '02',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Business documents arranged on a desk',
    title: 'College Affiliation Support', titleHi: 'कॉलेज संबद्धता सहायता',
    slug: 'business-support',
    label: 'For colleges and institutions', labelHi: 'कॉलेजों और संस्थानों के लिए',
    description: 'Process and documentation guidance for affiliation, AICTE-related paperwork, compliance, and renewals.', descriptionHi: 'कॉलेज संबद्धता, जहाँ लागू हो AICTE प्रक्रिया, अनुपालन और नवीनीकरण के लिए मार्गदर्शन।',
    includes: ['College affiliation process guidance', 'AICTE-related documentation support', 'Compliance, renewal and institution paperwork'], includesHi: ['कॉलेज संबद्धता प्रक्रिया का मार्गदर्शन', 'AICTE से जुड़े दस्तावेज़ों में सहायता', 'अनुपालन, नवीनीकरण और संस्थान के कागज़ात'],
    color: 'border-orange-500',
  },
  {
    number: '03',
    image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Tutor helping a student with online learning',
    title: 'Tutoring & Online Learning', titleHi: 'ट्यूटरिंग और ऑनलाइन पढ़ाई',
    slug: 'online-tutoring',
    label: 'For students and parents', labelHi: 'विद्यार्थियों और अभिभावकों के लिए',
    description: 'Explore subject tutoring enquiries and learning support for students.', descriptionHi: 'विद्यार्थियों के लिए विषय-आधारित ट्यूटरिंग और पढ़ाई संबंधी सहायता पाएँ।',
    includes: ['Subject-wise tutoring enquiries', 'Online and offline learning options', 'Tutor and student registration enquiries'], includesHi: ['विषय के अनुसार ट्यूटरिंग पूछताछ', 'ऑनलाइन और ऑफलाइन पढ़ाई के विकल्प', 'ट्यूटर और विद्यार्थी पंजीकरण पूछताछ'],
    color: 'border-violet-600',
  },
  {
    number: '04',
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'IT technician working with computer equipment',
    title: 'IT & Computer Support', titleHi: 'आईटी और कंप्यूटर सहायता',
    slug: 'it-support',
    label: 'Technology and repairs', labelHi: 'तकनीक और मरम्मत',
    description: 'Practical technical help for students, home users, offices, and small businesses.', descriptionHi: 'छात्रों, घरों, दफ्तरों और छोटे व्यवसायों के लिए व्यावहारिक तकनीकी सहायता।',
    includes: ['Computer and laptop troubleshooting', 'Software, printer and setup support', 'Wi-Fi, networking and CCTV assistance'], includesHi: ['कंप्यूटर और लैपटॉप समस्या सहायता', 'सॉफ्टवेयर, प्रिंटर और सेटअप सहायता', 'वाई-फाई, नेटवर्क और CCTV सहायता'],
    color: 'border-red-600',
  },
  {
    number: '05',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Business data and market research analytics displayed on a dashboard',
    title: 'Data Providing & Market Research', titleHi: 'डेटा उपलब्ध कराना और मार्केट रिसर्च',
    slug: 'data-providing-services',
    label: 'For institutions and businesses', labelHi: 'संस्थानों और व्यवसायों के लिए',
    description: 'Structured college, university, course, admission, company and market information based on public or authorised sources.', descriptionHi: 'सार्वजनिक या अधिकृत स्रोतों पर आधारित कॉलेज, यूनिवर्सिटी, कोर्स, एडमिशन, कंपनी और मार्केट की व्यवस्थित जानकारी।',
    includes: ['College and university data', 'Course, admission and business data', 'Market research and custom data lists'], includesHi: ['कॉलेज और यूनिवर्सिटी डेटा', 'कोर्स, एडमिशन और बिज़नेस डेटा', 'मार्केट रिसर्च और कस्टम डेटा सूची'],
    color: 'border-orange-500',
  },
  {
    number: '06',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Electrician working on a home installation',
    title: 'Home Services', titleHi: 'घरेलू सेवाएँ',
    slug: 'home-services',
    label: 'Help around the home', labelHi: 'घर के कामों में सहायता',
    description: 'Get help coordinating everyday home maintenance, installation, and repair requests.', descriptionHi: 'घर के रखरखाव, फिटिंग और मरम्मत के कामों के लिए सहायता पाएँ।',
    includes: ['Plumbing and electrician services', 'Fan, light and appliance installation', 'AC support and home maintenance'], includesHi: ['प्लंबिंग और इलेक्ट्रीशियन सेवाएँ', 'पंखा, लाइट और उपकरण लगाना', 'AC सहायता और घर का रखरखाव'],
    color: 'border-blue-700',
  },
];

const courseDescriptions = {
  BBA: ['Business foundations: management, marketing, finance and how organisations work.', 'व्यवसाय की बुनियाद: प्रबंधन, मार्केटिंग, वित्त और संस्थान कैसे काम करते हैं।'],
  BCA: ['Computing foundations: programming, software concepts and digital systems.', 'कंप्यूटिंग की बुनियाद: प्रोग्रामिंग, सॉफ्टवेयर की समझ और डिजिटल सिस्टम।'],
  MBA: ['Advanced business study for learners interested in management and leadership.', 'प्रबंधन और नेतृत्व में रुचि रखने वालों के लिए उन्नत व्यवसाय अध्ययन।'],
  MCA: ['Advanced study in computing, software development and technology applications.', 'कंप्यूटिंग, सॉफ्टवेयर विकास और तकनीकी अनुप्रयोगों का उन्नत अध्ययन।'],
  ANM: ['Nursing and community health study. Check course recognition and eligibility with the institution.', 'नर्सिंग और सामुदायिक स्वास्थ्य का अध्ययन। कोर्स की मान्यता और पात्रता संस्थान से जाँचें।'],
  GNM: ['General nursing study and patient-care foundations. Confirm current requirements with the institution.', 'सामान्य नर्सिंग और रोगी-देखभाल की बुनियाद। वर्तमान आवश्यकताएँ संस्थान से पक्की करें।'],
  'B.Sc. (Nursing)': ['Undergraduate nursing study combining health sciences and clinical learning.', 'स्वास्थ्य विज्ञान और क्लिनिकल सीख को जोड़ने वाला स्नातक नर्सिंग कोर्स।'],
};
const courseEligibility = {
  BBA: ['Usually after Class 12; stream rules vary by college.', 'आमतौर पर 12वीं के बाद; स्ट्रीम के नियम कॉलेज के अनुसार बदल सकते हैं।'],
  BCA: ['Usually after Class 12; mathematics or subject rules may vary.', 'आमतौर पर 12वीं के बाद; गणित या विषय संबंधी नियम अलग हो सकते हैं।'],
  MBA: ['A bachelor’s degree is generally required; selection rules vary.', 'आमतौर पर स्नातक डिग्री आवश्यक होती है; चयन नियम अलग हो सकते हैं।'],
  MCA: ['A bachelor’s degree is generally required; mathematics requirements may apply.', 'आमतौर पर स्नातक डिग्री आवश्यक होती है; गणित की शर्त लागू हो सकती है।'],
  ANM: ['Usually after Class 12; age and subject rules vary.', 'आमतौर पर 12वीं के बाद; आयु और विषय संबंधी नियम अलग हो सकते हैं।'],
  GNM: ['Usually after Class 12; science and other eligibility rules vary.', 'आमतौर पर 12वीं के बाद; विज्ञान और अन्य पात्रता नियम अलग हो सकते हैं।'],
  'B.Sc. (Nursing)': ['Usually after Class 12 with science subjects; confirm current subject and entrance rules.', 'आमतौर पर विज्ञान विषयों के साथ 12वीं के बाद; विषय और प्रवेश परीक्षा के नियम जाँचें।'],
};
const HomePage = () => {
  const { language } = useLanguage();
  const hi = language === 'hi';
  const t = (english, hindi) => hi ? hindi : english;
  return (
  <main className='bg-white text-slate-900'>
    <section className='relative isolate overflow-hidden bg-[#071a33] text-white'>
      <div className='absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_40%,rgba(35,104,205,.38),transparent_38%),radial-gradient(circle_at_8%_100%,rgba(245,166,35,.14),transparent_28%)]' />
      <div className='absolute -right-32 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full border border-white/10' aria-hidden='true' />
      <div className='mx-auto grid min-h-0 max-w-7xl items-center gap-8 px-5 py-10 sm:px-8 md:min-h-[650px] md:grid-cols-[1.03fr_.97fr] md:gap-10 md:px-10 md:py-20 lg:gap-14'>
        <div className='relative z-10 max-w-2xl'>
          <div className='mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-100 backdrop-blur'>
            <span className='h-2 w-2 rounded-full bg-[#f5a623] shadow-[0_0_12px_rgba(245,166,35,.9)]' />
            {t('Admission & Career Guidance', 'एडमिशन और करियर कंसल्टेंसी')}
          </div>
          <p className='mb-4 text-sm font-extrabold uppercase tracking-[0.22em] text-[#ffbd59]'>{t('Education Guidance. Institutional Support. Clearer Opportunities.', 'शिक्षा मार्गदर्शन। संस्थागत सहायता। बेहतर अवसर।')}</p>
          <h1 className='max-w-[720px] text-[2.8rem] font-black leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl lg:text-[4.35rem]'>
            {hi ? <>एडमिशन मार्गदर्शन। <span className='text-[#ffb13b]'>AICTE सहायता और कॉलेज संबद्धता।</span></> : <>Admissions.<br/><span className='text-[#ffb13b]'>AICTE Support. College Affiliation.</span></>}
          </h1>
          <p className='mt-7 max-w-xl text-base leading-8 text-blue-100/90 sm:text-lg'>
            {t('For students, EYEPEK provides course selection and admission guidance. For colleges and institutions, we offer independent AICTE-related documentation support and university affiliation process guidance—helping you understand requirements, organise records and plan the next step.', 'विद्यार्थियों के एडमिशन से लेकर AICTE से जुड़े दस्तावेज़ों और कॉलेज संबद्धता प्रक्रिया तक—EYEPEK विद्यार्थियों, कॉलेजों और संस्थानों को आवश्यकताओं को समझने, दस्तावेज़ व्यवस्थित करने और अगले कदम की योजना बनाने में मदद करता है।')}
          </p>
          <div className='mt-9 flex flex-wrap items-center gap-3'>
            <a href='#national-services' className='inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#f5a623] px-6 py-4 text-sm font-extrabold text-[#102b4e] shadow-[0_12px_30px_rgba(245,166,35,.22)] transition hover:-translate-y-1 hover:bg-[#ffc15c] sm:text-base'>{t('Explore Our Services', 'हमारी सेवाएँ देखें')} <FaArrowRight aria-hidden='true' /></a>
            <a href='https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20I%20need%20help%20with%20admissions%2C%20AICTE%20support%20or%20college%20affiliation.' target='_blank' rel='noreferrer' className='inline-flex min-h-14 items-center justify-center rounded-xl border border-emerald-300/40 bg-emerald-500/15 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-500/25 sm:text-base'>{t('WhatsApp Us', 'WhatsApp करें')}</a>
          </div>
          <div className='mt-10 border-t border-white/15 pt-6'>
            <p className='mb-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-200'>{t('Explore our three core services', 'हमारी तीन मुख्य सेवाएँ')}</p>
            <div className='grid gap-2 sm:grid-cols-3'>
              <a href='/course-finder' className='group inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-3 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#ffbd59] hover:bg-white/15'><FaGraduationCap className='shrink-0 text-[#ffbd59]'/> <span>{t('Admission guidance', 'प्रवेश मार्गदर्शन')}</span><FaArrowRight className='ml-auto shrink-0 text-xs text-[#ffbd59]'/></a>
              <a href='/services/aicte-documentation' className='group inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-3 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#ffbd59] hover:bg-white/15'><FaUniversity className='shrink-0 text-[#ffbd59]'/> <span>{t('AICTE documentation support', 'AICTE दस्तावेज़ सहायता')}</span><FaArrowRight className='ml-auto shrink-0 text-xs text-[#ffbd59]'/></a>
              <a href='/services/college-affiliation' className='group inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/[0.07] px-3 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#ffbd59] hover:bg-white/15'><FaFileAlt className='shrink-0 text-[#ffbd59]'/> <span>{t('College affiliation guidance', 'कॉलेज संबद्धता मार्गदर्शन')}</span><FaArrowRight className='ml-auto shrink-0 text-xs text-[#ffbd59]'/></a>
            </div>
          </div>
        </div>
        <div className='relative mx-auto w-full max-w-[590px] md:pl-2'>
          <div className='absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-blue-400/40 via-sky-300/10 to-orange-300/30 blur-2xl' aria-hidden='true' />
          <div className='relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-[0_35px_90px_rgba(0,0,0,.35)] backdrop-blur-sm'>
            <div className='relative overflow-hidden rounded-[1.5rem]'>
              <img src='/images/students-campus.jpg' alt={t('Students learning together in a modern campus', 'आधुनिक कैंपस में साथ पढ़ते विद्यार्थी')} className='h-[350px] w-full object-cover sm:h-[455px]' width='1200' height='800' fetchPriority='high' decoding='async' />
              <div className='absolute inset-0 bg-gradient-to-t from-[#071a33]/90 via-[#071a33]/10 to-transparent' />
              <div className='absolute left-5 top-5 rounded-full border border-white/25 bg-[#071a33]/55 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-md'>{t('YOUR JOURNEY STARTS HERE', 'आपकी शुरुआत यहाँ से')}</div>
              <div className='absolute inset-x-0 bottom-0 p-6 sm:p-8'>
                <p className='text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffbd59]'>{t('One platform. Multiple ways to grow.', 'एक प्लेटफॉर्म। आगे बढ़ने के कई रास्ते।')}</p>
                <p className='mt-3 max-w-sm text-2xl font-black leading-tight text-white sm:text-3xl'>{t('Life begins here.', 'ज़िंदगी की नई शुरुआत यहीं से।')}</p>
              </div>
            </div>
          </div>
          <div className='relative mx-auto mt-4 grid max-w-md grid-cols-2 gap-3 sm:absolute sm:-bottom-7 sm:-left-8 sm:mt-0 sm:w-[calc(100%+1rem)] sm:max-w-none'>
            <div className='rounded-2xl border border-white/15 bg-[#123b72] p-4 shadow-2xl shadow-black/20'><span className='block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#ffbd59]'>{t('College support', 'कॉलेज सहायता')}</span><span className='mt-1 block text-sm font-bold text-white'>{t('Affiliation & AICTE documentation', 'संबद्धता और AICTE दस्तावेज़')}</span></div>
            <div className='rounded-2xl border border-white/15 bg-[#123b72] p-4 shadow-2xl shadow-black/20'><span className='block text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#ffbd59]'>{t('Online tutoring', 'ऑनलाइन ट्यूटरिंग')}</span><span className='mt-1 block text-sm font-bold text-white'>{t('Learn with subject tutors', 'विषय विशेषज्ञों से सीखें')}</span></div>
          </div>
        </div>
      </div>
    </section>

    <section id='audience' className='relative z-10 bg-white px-5 py-10 sm:px-8 md:px-10 md:py-14'>
      <div className='mx-auto max-w-7xl'>
        <div className='text-center'>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>{t('Choose your path','अपनी ज़रूरत चुनें')}</p>
          <h2 className='mt-2 text-2xl font-black text-[#183f78] sm:text-3xl'>{t('How Can We Help You?','हम आपकी कैसे मदद कर सकते हैं?')}</h2>
          <p className='mt-2 text-sm text-slate-600'>{t('Go straight to the support you are looking for.','अपनी ज़रूरत की सहायता सीधे चुनें।')}</p>
        </div>
        <div className='mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
          <a href='/course-finder' className='group flex items-center gap-4 rounded-2xl border border-orange-100 bg-[#fffaf4] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
            <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-orange-700'><FaUserGraduate /></span>
            <span className='min-w-0'><strong className='block text-lg font-extrabold text-[#183f78]'>{t('I am a Student','मैं विद्यार्थी हूँ')}</strong><span className='mt-1 block text-sm text-slate-600'>{t('Course Finder & Admission Checklist','कोर्स फाइंडर और प्रवेश चेकलिस्ट')}</span><span className='mt-2 inline-flex items-center gap-2 text-sm font-bold text-orange-700'>{t('Explore courses','कोर्स देखें')} <FaArrowRight /></span></span>
          </a>
          <a href='/services/college-affiliation' className='group flex items-center gap-4 rounded-2xl border border-blue-100 bg-[#f5f9ff] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
            <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-blue-800'><FaBuilding /></span>
            <span className='min-w-0'><strong className='block text-lg font-extrabold text-[#183f78]'>{t('I represent a College','मैं कॉलेज का प्रतिनिधित्व करता हूँ')}</strong><span className='mt-1 block text-sm text-slate-600'>{t('College Affiliation & AICTE Support','कॉलेज संबद्धता और AICTE सहायता')}</span><span className='mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-800'>{t('Institution support','संस्थान सहायता')} <FaArrowRight /></span></span>
          </a>
          <a href='/services/online-tutoring' className='group flex items-center gap-4 rounded-2xl border border-violet-100 bg-violet-50/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
            <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl text-violet-800'><FaGraduationCap /></span>
            <span className='min-w-0'><strong className='block text-lg font-extrabold text-[#183f78]'>{t('I need an Online Tutor','मुझे ऑनलाइन ट्यूटर चाहिए')}</strong><span className='mt-1 block text-sm text-slate-600'>{t('Subject support and tutor enquiries','विषय सहायता और ट्यूटर संबंधी पूछताछ')}</span><span className='mt-2 inline-flex items-center gap-2 text-sm font-bold text-violet-800'>{t('Explore online tutoring','ऑनलाइन ट्यूटरिंग देखें')} <FaArrowRight /></span></span>
          </a>
                    <a href='/services/it-support' className='group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg'>
            <span className='flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-slate-200 text-2xl text-slate-800'><FaLaptop /></span>
            <span className='min-w-0'><strong className='block text-lg font-extrabold text-[#183f78]'>{t('I need IT Support','मुझे IT सहायता चाहिए')}</strong><span className='mt-1 block text-sm text-slate-600'>{t('Computer, Network & Technical Services','कंप्यूटर, नेटवर्क और तकनीकी सेवाएँ')}</span><span className='mt-2 inline-flex items-center gap-2 text-sm font-bold text-blue-800'>{t('Get IT support','IT सहायता पाएँ')} <FaArrowRight /></span></span>
          </a>
        </div>
      </div>
    </section>
    <section id='how-it-works' className='bg-[#f3f7fc] px-5 py-9 sm:px-8 md:px-10'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-6 text-center'><p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>{t('A simple process','आसान प्रक्रिया')}</p><h2 className='mt-2 text-2xl font-black text-[#183f78]'>{t('How It Works','काम कैसे होता है')}</h2></div>
        <div className='grid gap-3 md:grid-cols-3'>
          {[[FaComments,t('Tell Us Your Need','अपनी ज़रूरत बताएँ'),t('Share your question or service requirement.','अपना सवाल या सेवा की ज़रूरत साझा करें।')],[FaClipboardList,t('Get Free Consultation & Checklist','निःशुल्क सलाह और चेकलिस्ट पाएँ'),t('Understand the next steps and documents to prepare.','अगले कदम और तैयार किए जाने वाले दस्तावेज़ समझें।')],[FaCheckCircle,t('Complete Documentation / Setup','दस्तावेज़ या सेटअप पूरा करें'),t('Proceed with the relevant institution or technical service.','संबंधित संस्थान या तकनीकी सेवा के साथ आगे बढ़ें।')]].map(([Icon,title,desc],i)=><div key={title} className='flex items-center gap-4 rounded-xl border border-blue-100 bg-white p-4'><span className='flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-800'><Icon /></span><span><strong className='block text-sm font-extrabold text-[#183f78]'>{i+1}. {title}</strong><span className='mt-1 block text-xs leading-5 text-slate-600'>{desc}</span></span></div>)}
        </div>
        <p className='mt-4 text-center text-xs text-slate-500'>{t('Consultation and checklists are informational; official decisions, approvals, fees and service availability are confirmed by the relevant institution or provider.','सलाह और चेकलिस्ट जानकारी के लिए हैं; आधिकारिक निर्णय, मंज़ूरी, फीस और सेवा उपलब्धता संबंधित संस्थान या प्रदाता से पक्की करें।')}</p>
      </div>
    </section>

    <section id="national-services" className="relative overflow-hidden bg-[#f3f7fc] px-5 py-12 sm:px-8 md:px-10 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid gap-4 border-b border-blue-100 pb-7 text-left lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
              <span className="h-2 w-2 rounded-full bg-[#f5a623]" /> {t("One platform. Education, institutions & technology.", "एक प्लेटफॉर्म। शिक्षा, संस्थान और तकनीक।")}
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#183f78] sm:text-4xl md:text-[2.7rem]">
              {t("Practical guidance. Clear next steps.", "व्यावहारिक मार्गदर्शन। अगले कदमों की स्पष्टता।")}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:justify-self-end">
            {t("We help students, institutions and businesses understand their options, organise requirements and take informed next steps across education and technology.", "हम विद्यार्थियों, संस्थानों और व्यवसायों को शिक्षा और तकनीक से जुड़े विकल्प समझने, ज़रूरतें व्यवस्थित करने और सोच-समझकर अगले कदम उठाने में मदद करते हैं।")}
          </p>
        </div>

        <div className="mb-10 grid items-stretch gap-5 md:grid-cols-3">
          <article className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_35px_rgba(20,55,100,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80" alt={t("Students exploring higher education options", "उच्च शिक्षा के विकल्प देखते विद्यार्थी")} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("For students", "विद्यार्थियों के लिए")}</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("Core service 01", "मुख्य सेवा 01")}</span>
              <h3 className="mt-2 text-xl font-black text-[#183f78]">{t("Admission & Career Guidance", "एडमिशन और करियर मार्गदर्शन")}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t("Explore BBA, BCA, MBA, MCA and nursing options with guidance on course selection, eligibility, college options, admission steps and required documents.", "BBA, BCA, MBA, MCA और नर्सिंग कोर्स के विकल्पों के साथ चयन, पात्रता, कॉलेज, प्रवेश प्रक्रिया और आवश्यक दस्तावेज़ों पर मार्गदर्शन पाएँ।")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><a href="/services/education" className="inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">{t("Explore admission guidance", "एडमिशन मार्गदर्शन देखें")} <FaArrowRight /></a><a href="/contact?audience=student&service=Admission%20%26%20career%20guidance" className="inline-flex items-center gap-2 rounded-lg bg-[#f5a623] px-4 py-2.5 text-sm font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]">{t("Send student enquiry", "Student enquiry भेजें")} <FaArrowRight /></a></div>
            </div>
          </article>
          <article className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_35px_rgba(20,55,100,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80" alt={t("Institutional compliance documents", "संस्थान के अनुपालन दस्तावेज़")} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("For institutions", "संस्थानों के लिए")}</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("Core service 02", "मुख्य सेवा 02")}</span>
              <h3 className="mt-2 text-xl font-black text-[#183f78]">{t("AICTE Documentation Support", "AICTE दस्तावेज़ सहायता")}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t("Guidance on applicable AICTE processes, document preparation, institutional records, compliance requirements and renewal-related paperwork.", "जहाँ लागू हो, AICTE प्रक्रिया, दस्तावेज़ तैयार करने, संस्थागत रिकॉर्ड, अनुपालन आवश्यकताओं और नवीनीकरण संबंधी कागज़ात पर मार्गदर्शन।")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><a href="/services/aicte-documentation" className="inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">{t("Explore AICTE support", "AICTE सहायता देखें")} <FaArrowRight /></a><a href="/contact?audience=institution&service=AICTE%20documentation%20support" className="inline-flex items-center gap-2 rounded-lg bg-[#f5a623] px-4 py-2.5 text-sm font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]">{t("Send institution enquiry", "Institution enquiry भेजें")} <FaArrowRight /></a></div>
            </div>
          </article>
          <article className="group overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_12px_35px_rgba(20,55,100,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-44 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80" alt={t("Modern educational institution building", "आधुनिक शैक्षणिक संस्थान")} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("For colleges", "कॉलेजों के लिए")}</span>
            </div>
            <div className="p-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">{t("Core service 03", "मुख्य सेवा 03")}</span>
              <h3 className="mt-2 text-xl font-black text-[#183f78]">{t("College Affiliation Support", "कॉलेज संबद्धता सहायता")}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t("Understand affiliation procedures, university coordination, institutional documentation, renewals and the records colleges may need to organise.", "संबद्धता प्रक्रिया, विश्वविद्यालय समन्वय, संस्थागत दस्तावेज़, नवीनीकरण और कॉलेजों के आवश्यक रिकॉर्ड व्यवस्थित करने में मार्गदर्शन पाएँ।")}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3"><a href="/services/college-affiliation" className="inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">{t("Explore affiliation support", "संबद्धता सहायता देखें")} <FaArrowRight /></a><a href="/contact?audience=institution&service=College%20affiliation%20support" className="inline-flex items-center gap-2 rounded-lg bg-[#f5a623] px-4 py-2.5 text-sm font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]">{t("Send institution enquiry", "Institution enquiry भेजें")} <FaArrowRight /></a></div>
            </div>
          </article>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-2">
          <article className="group overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_12px_40px_rgba(20,55,100,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(20,55,100,0.14)]">
            <div className="relative h-52 overflow-hidden sm:h-60">
              <img src="/images/students-library.jpg" alt={t("Students collaborating in a library", "लाइब्रेरी में साथ काम करते विद्यार्थी")} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/65 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-6 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#2454b8]">{t("Division 01 · Education", "विभाग 01 · शिक्षा")}</span>
            </div>
            <div className="p-6 sm:p-8 md:p-9">
              <h3 className="text-2xl font-black text-[#183f78] sm:text-3xl">{t("EYEPEK Education Services", "EYEPEK Education Services")}</h3>
              <p className="mt-3 leading-7 text-slate-600">{t("Practical guidance and organised documentation support for students, colleges and educational institutions.", "छात्रों, कॉलेजों और शैक्षणिक संस्थानों के लिए व्यावहारिक मार्गदर्शन और व्यवस्थित दस्तावेज़ सहायता।")}</p>
              <ul className="mt-5 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-2">
                {[
                  t("Course & admission guidance", "कोर्स और प्रवेश मार्गदर्शन"),
                  t("Online tutoring enquiries & tutor onboarding", "ऑनलाइन ट्यूटरिंग पूछताछ और ट्यूटर पंजीकरण"),
                  t("College affiliation documentation", "कॉलेज संबद्धता दस्तावेज़"),
                  t("Compliance & renewal support", "अनुपालन और नवीनीकरण सहायता"),
                  t("Institutional documentation", "संस्थान के दस्तावेज़"),
                  t("AICTE-related documentation support", "AICTE से संबंधित दस्तावेज़ सहायता"),
                  t("State university affiliation & coordination support", "राज्य विश्वविद्यालय संबद्धता और समन्वय सहायता")
                ].map(item => <li key={item} className="flex items-start gap-2"><span className="mt-0.5 font-black text-[#df8914]">✓</span>{item}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/services/education" className="inline-flex items-center gap-2 rounded-xl bg-[#2864d7] px-5 py-3 font-bold text-white transition hover:bg-[#1e4fae]">{t("Student Guidance", "छात्र मार्गदर्शन")} <FaArrowRight aria-hidden="true" /></a>
                <a href="/services/online-tutoring" className="inline-flex items-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-5 py-3 font-bold text-violet-800 transition hover:bg-violet-100">{t("Online Tutoring", "ऑनलाइन ट्यूटरिंग")} <FaArrowRight aria-hidden="true" /></a>
                <a href="/services/business-support" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-[#2454b8] transition hover:bg-blue-50">{t("Institution Support", "संस्थान सहायता")} <FaArrowRight aria-hidden="true" /></a>
              </div>
            </div>
          </article>

          <article className="group overflow-hidden rounded-3xl border border-blue-100 bg-[#f7faff] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative h-56 overflow-hidden sm:h-64">
              <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85" alt={t("Computer hardware and technology close-up", "कंप्यूटर हार्डवेयर और तकनीक")} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/65 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-6 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#2454b8]">{t("Division 02 · Technology", "विभाग 02 · तकनीक")}</span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="text-2xl font-black text-[#183f78] sm:text-3xl">{t("EYEPEK IT & Technical Services", "EYEPEK IT और तकनीकी सेवाएँ")}</h3>
              <p className="mt-3 leading-7 text-slate-600">{t("Reliable technical assistance for homes, students, offices and growing businesses.", "घरों, विद्यार्थियों, कार्यालयों और व्यवसायों के लिए भरोसेमंद तकनीकी सहायता।")}</p>
              <ul className="mt-5 grid gap-3 text-sm font-semibold text-slate-700 sm:grid-cols-2">
                {[
                  t("Computer & laptop support", "कंप्यूटर और लैपटॉप सहायता"),
                  t("Software & printer setup", "सॉफ्टवेयर और प्रिंटर सेटअप"),
                  t("Networking & CCTV", "नेटवर्किंग और CCTV"),
                  t("Remote & on-site assistance", "रिमोट और ऑन-साइट सहायता"),
                  t("Website design & development", "वेबसाइट डिजाइन और डेवलपमेंट"),
                  t("Mobile app development", "मोबाइल ऐप डेवलपमेंट"),
                  t("Internet service provider (ISP) solutions", "इंटरनेट सेवा प्रदाता (ISP) समाधान"),
                  t("Data providing & market research", "डेटा उपलब्ध कराना और मार्केट रिसर्च")
                ].map(item => <li key={item} className="flex items-start gap-2"><span className="mt-0.5 font-black text-[#df8914]">✓</span>{item}</li>)}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/services/it-support" className="inline-flex items-center gap-2 rounded-xl bg-[#2864d7] px-5 py-3 font-bold text-white transition hover:bg-[#1e4fae]">{t("Explore IT Services", "IT सेवाएँ देखें")} <FaArrowRight aria-hidden="true" /></a>
                <a href="/services/data-providing-services" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-[#2454b8] transition hover:bg-blue-50">{t("Data Services", "डेटा सेवाएँ")} <FaArrowRight aria-hidden="true" /></a>
                <a href="/contact" className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-bold text-[#2454b8] transition hover:bg-blue-50">{t("Contact Us", "संपर्क करें")} <FaArrowRight aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>


    <section id="business-divisions" className="bg-white px-5 py-14 sm:px-8 md:px-10 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-blue-700">
            <span className="h-2 w-2 rounded-full bg-[#f5a623]" /> {t('Five specialised business divisions', 'पाँच विशेष व्यावसायिक विभाग')}
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#183f78] sm:text-4xl md:text-5xl">
            {t('One brand. Five divisions. Integrated solutions.', 'एक ब्रांड। पाँच विभाग। एकीकृत समाधान।')}
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            {t('EYEPEK brings together education guidance, institutional support, software, AI automation and data services to help students, institutions and businesses move forward.', 'EYEPEK शिक्षा मार्गदर्शन, संस्थागत सहायता, सॉफ्टवेयर, AI ऑटोमेशन और डेटा सेवाओं को एक साथ लाता है, ताकि विद्यार्थी, संस्थान और व्यवसाय आगे बढ़ सकें।')}
          </p>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              number: '01',
              Icon: FaGraduationCap,
              title: 'EYEPEK Education',
              subtitle: 'Admission & Career Guidance',
              description: 'Practical guidance for students exploring courses, colleges and their next education steps.',
              items: ['College and university admission guidance', 'Course selection and career guidance', 'Application and document assistance', 'Student and tutoring support'],
              titleHi: 'EYEPEK Education',
              subtitleHi: 'प्रवेश और करियर मार्गदर्शन',
              descriptionHi: 'कोर्स, कॉलेज और शिक्षा के अगले कदम तलाश रहे विद्यार्थियों के लिए व्यावहारिक मार्गदर्शन।',
              itemsHi: ['कॉलेज और विश्वविद्यालय प्रवेश मार्गदर्शन', 'कोर्स चयन और करियर मार्गदर्शन', 'आवेदन और दस्तावेज़ सहायता', 'विद्यार्थी और ट्यूटरिंग सहायता'],
              href: '/services/education',
              cta: 'Explore education services',
              ctaHi: 'शिक्षा सेवाएँ देखें',
            },
            {
              number: '02',
              Icon: FaUniversity,
              title: 'EYEPEK Institutional',
              subtitle: 'Institutional Consulting & Documentation',
              description: 'Process guidance and documentation support for educational institutions.',
              items: ['AICTE-related guidance and documentation', 'College affiliation process support', 'Institutional records and compliance paperwork', 'Renewal and establishment documentation'],
              titleHi: 'EYEPEK Institutional',
              subtitleHi: 'संस्थागत परामर्श और दस्तावेज़',
              descriptionHi: 'शैक्षणिक संस्थानों के लिए प्रक्रिया संबंधी मार्गदर्शन और दस्तावेज़ सहायता।',
              itemsHi: ['AICTE संबंधी मार्गदर्शन और दस्तावेज़', 'कॉलेज संबद्धता प्रक्रिया सहायता', 'संस्थागत रिकॉर्ड और अनुपालन दस्तावेज़', 'नवीनीकरण और स्थापना संबंधी दस्तावेज़'],
              href: '/services/business-support',
              cta: 'Explore institutional support',
              ctaHi: 'संस्थागत सहायता देखें',
            },
            {
              number: '03',
              Icon: FaLaptop,
              title: 'EYEPEK Software',
              subtitle: 'Education & Business Software Solutions',
              description: 'Digital platforms designed to simplify academic, administrative and business workflows.',
              items: ['College ERP and student information systems', 'Learning Management Systems (LMS)', 'CRM and admission management', 'Custom websites and mobile applications'],
              titleHi: 'EYEPEK Software',
              subtitleHi: 'शिक्षा और व्यवसाय सॉफ्टवेयर समाधान',
              descriptionHi: 'शैक्षणिक, प्रशासनिक और व्यावसायिक प्रक्रियाओं को सरल बनाने वाले डिजिटल प्लेटफॉर्म।',
              itemsHi: ['कॉलेज ERP और छात्र सूचना प्रणाली', 'लर्निंग मैनेजमेंट सिस्टम (LMS)', 'CRM और प्रवेश प्रबंधन', 'कस्टम वेबसाइट और मोबाइल ऐप'],
              href: '/contact?service=College%20ERP%2C%20LMS%20and%20CRM',
              cta: 'Discuss a software solution',
              ctaHi: 'सॉफ्टवेयर समाधान पर बात करें',
            },
            {
              number: '04',
              Icon: FaTools,
              title: 'EYEPEK AI',
              subtitle: 'Artificial Intelligence & Business Automation',
              description: 'AI-powered assistants and workflow automation concepts for everyday business operations.',
              items: ['AI business agents and assistants', 'Customer support automation', 'Admission and enquiry assistants', 'WhatsApp, voice and workflow automation'],
              titleHi: 'EYEPEK AI',
              subtitleHi: 'आर्टिफिशियल इंटेलिजेंस और बिज़नेस ऑटोमेशन',
              descriptionHi: 'रोज़मर्रा के व्यावसायिक कार्यों के लिए AI सहायक और वर्कफ़्लो ऑटोमेशन समाधान।',
              itemsHi: ['AI बिज़नेस एजेंट और सहायक', 'कस्टमर सपोर्ट ऑटोमेशन', 'एडमिशन और पूछताछ सहायक', 'WhatsApp, वॉइस और वर्कफ़्लो ऑटोमेशन'],
              href: '/contact?service=AI%20agents%20and%20business%20automation',
              cta: 'Discuss AI automation',
              ctaHi: 'AI ऑटोमेशन पर बात करें',
            },
            {
              number: '05',
              Icon: FaClipboardList,
              title: 'EYEPEK Data',
              subtitle: 'Education, Institutional & Business Intelligence',
              description: 'Structured research and data services using publicly available or properly authorised sources.',
              items: ['College and university information', 'Course and admission data', 'Company and business information', 'Market research and custom data reports'],
              titleHi: 'EYEPEK Data',
              subtitleHi: 'शिक्षा, संस्थागत और व्यावसायिक डेटा',
              descriptionHi: 'सार्वजनिक रूप से उपलब्ध या विधिवत अधिकृत स्रोतों से व्यवस्थित शोध और डेटा सेवाएँ।',
              itemsHi: ['कॉलेज और विश्वविद्यालय की जानकारी', 'कोर्स और प्रवेश डेटा', 'कंपनी और व्यवसाय संबंधी जानकारी', 'मार्केट रिसर्च और कस्टम डेटा रिपोर्ट'],
              href: '/services/data-providing-services',
              cta: 'Explore data services',
              ctaHi: 'डेटा सेवाएँ देखें',
            },
          ].map(({ number, Icon, title, subtitle, description, items, titleHi, subtitleHi, descriptionHi, itemsHi, href, cta, ctaHi }) => (
            <article key={number} className="group flex h-full flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_12px_35px_rgba(20,55,100,0.07)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(20,55,100,0.12)] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-[#2864d7] ring-1 ring-blue-100 transition group-hover:bg-[#2864d7] group-hover:text-white">
                  <Icon aria-hidden="true" />
                </span>
                <span className="text-sm font-black tracking-[0.18em] text-orange-500">{number}</span>
              </div>
              <h3 className="mt-5 text-xl font-black text-[#183f78]">{t(title, titleHi)}</h3>
              <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#2864d7]">{t(subtitle, subtitleHi)}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{t(description, descriptionHi)}</p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-slate-700">
                {(hi ? itemsHi : items).map(item => <li key={item} className="flex items-start gap-2"><span className="mt-0.5 font-black text-[#df8914]">✓</span><span>{item}</span></li>)}
              </ul>
              <a href={href} className="mt-6 inline-flex items-center gap-2 border-t border-blue-100 pt-4 text-sm font-extrabold text-[#2454b8] transition group-hover:gap-3 group-hover:text-[#df8914]">
                {t(cta, ctaHi)} <FaArrowRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="mt-7 text-center text-xs leading-6 text-slate-500">
          {t('Institutional guidance does not represent or guarantee approval by any regulator or university. Data services are subject to source permissions, accuracy checks and applicable privacy requirements.', 'संस्थागत मार्गदर्शन किसी नियामक या विश्वविद्यालय से मंज़ूरी का प्रतिनिधित्व या गारंटी नहीं देता। डेटा सेवाएँ स्रोत की अनुमति, सत्यापन और लागू गोपनीयता नियमों के अधीन हैं।')}
        </p>
      </div>
    </section>

    <section id='admissions' className='bg-white text-slate-800'>
      <div className='mx-auto max-w-7xl px-5 py-10 sm:px-8 md:px-10 md:py-12'>
        <div className='mb-6 flex flex-col gap-4 border-b border-slate-300/70 pb-5 lg:flex-row lg:items-end lg:justify-between'>
          <div className='max-w-3xl'>
            <p className='text-xs font-extrabold uppercase tracking-[0.2em] text-orange-600'>{t('EYEPEK · EDUCATION GUIDANCE','EYEPEK · शिक्षा मार्गदर्शन')}</p>
            <h2 className='mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#142b4a] sm:text-3xl md:text-4xl'>{t('Choose a course. Plan your future.','कोर्स चुनें। अपना भविष्य बनाएँ।')}</h2>
            <p className='mt-2 max-w-2xl text-sm leading-6 text-slate-600'>{t('Explore popular programmes and get guidance on eligibility, admission steps and documents.','लोकप्रिय कोर्स देखें और पात्रता, प्रवेश प्रक्रिया तथा दस्तावेज़ों की जानकारी पाएँ।')}</p>
          </div>
          <div className='flex shrink-0 flex-wrap gap-2'>
            <a href='/contact' className='inline-flex items-center justify-center gap-2 rounded-lg bg-[#173f70] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#102f56]'>{t('Course guidance','कोर्स मार्गदर्शन')} <FaArrowRight aria-hidden='true' /></a>
            <a href='https://wa.me/917004374250?text=Namaste%20EYEPEK%2C%20mujhe%20course%20aur%20admission%20ki%20jaankari%20chahiye.' target='_blank' rel='noreferrer' className='inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white/70 px-4 py-2.5 text-sm font-bold text-[#173f70] transition hover:border-[#173f70] hover:bg-white'>{t('WhatsApp','WhatsApp')}</a>
          </div>
        </div>
        <div className='grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {courses.map((course, index) => {
            const palettes = ['bg-[#dce9f6] border-[#c5d8ec]', 'bg-[#fbe8d8] border-[#f2d2b7]', 'bg-[#e4e5f5] border-[#d0d2eb]', 'bg-[#dcefe9] border-[#c5e2d8]'];
            const palette = palettes[index % palettes.length];
            return <a key={course} href={courseGuideSlugs[course] ? `/guides/${courseGuideSlugs[course]}` : `/contact?course=${encodeURIComponent(course)}`} aria-label={t(`Enquire about ${course}`, `${course} के बारे में पूछें`)} className={`group relative flex min-h-[190px] flex-col rounded-xl border p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:p-5 ${palette}`}>
              <div className='flex items-center justify-between'>
                <span className='inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/75 text-[#173f70]'><FaGraduationCap size={18} aria-hidden='true' /></span>
                <span className='text-xs font-bold tracking-widest text-slate-500'>0{index + 1}</span>
              </div>
              <h3 className='mt-3 text-2xl font-extrabold tracking-tight text-[#142b4a]'>{course}</h3>
              <p className='mt-1 flex-1 text-xs leading-5 text-slate-700'>{t(courseDescriptions[course]?.[0] || 'Course details vary by institution.', courseDescriptions[course]?.[1] || 'कोर्स का विवरण संस्थान के अनुसार अलग हो सकता है।')}</p>
              <p className='mt-2 rounded-lg bg-white/60 px-2.5 py-2 text-[11px] leading-5 text-slate-700'><strong>{t('Typical entry route:', 'सामान्य प्रवेश मार्ग:')}</strong> {t(courseEligibility[course]?.[0] || 'Confirm current eligibility with the institution.', courseEligibility[course]?.[1] || 'वर्तमान पात्रता संबंधित संस्थान से पक्की करें।')}</p>
              <div className='mt-3 flex items-center justify-between border-t border-slate-500/15 pt-2.5'>
                <span className='text-[11px] font-semibold text-slate-600'>{t('Course guide','कोर्स गाइड')}</span>
                <span className='inline-flex items-center gap-1 text-xs font-extrabold text-[#bd5b08] transition group-hover:gap-2'>{t('Read guide','गाइड पढ़ें')} <FaArrowRight aria-hidden='true' /></span>
              </div>
            </a>;
          })}
          <a href='/contact?course=Other' className='flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-dashed border-[#c5a77d] bg-gradient-to-br from-[#fff0d9] to-[#f4dfc5] p-4 text-center transition hover:from-[#ffe7c5] hover:to-[#f3d6b3] sm:p-5'>
            <span className='flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-xl font-medium text-[#173f70]'>+</span>
            <p className='mt-3 text-lg font-extrabold text-[#142b4a]'>{t('And more courses','और भी कोर्स')}</p>
            <p className='mt-1 text-xs leading-5 text-slate-700'>{t('Tell us what you are looking for.','हमें बताएँ कि आप क्या खोज रहे हैं।')}</p>
            <span className='mt-2 text-xs font-extrabold text-[#bd5b08]'>{t('Ask our team','हमारी टीम से पूछें')} →</span>
          </a>
        </div>
        <p className='mt-3 text-xs leading-5 text-slate-500'>{t('Eligibility hints are general guidance only. Always confirm current course-specific criteria with the college or university before applying.', 'पात्रता संबंधी संकेत सामान्य जानकारी हैं। आवेदन से पहले वर्तमान नियम कॉलेज या विश्वविद्यालय से ज़रूर जाँचें।')}</p>
        <div className='mt-5 flex flex-col gap-2 rounded-xl border border-[#cbd6e2] bg-[#dfe8f1] px-4 py-3 sm:flex-row sm:items-center sm:justify-between'>
          <p className='text-xs leading-5 text-slate-600'>{t('Course availability, fees and admission requirements should be confirmed with the relevant institution.','कोर्स की उपलब्धता, फीस और प्रवेश की शर्तें संबंधित संस्थान से जाँचें।')}</p>
          <a href='tel:7004374250' className='shrink-0 text-xs font-extrabold text-[#173f70] hover:text-orange-600'>{t('Call 7004374250','7004374250 पर कॉल करें')}</a>
        </div>
      </div>
    </section>

    

    

    <section id='about' className='bg-white px-5 py-16 sm:px-8 md:px-10 md:py-20'>
      <div className='mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center'>
        <div>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>{t('A clear way forward','आगे बढ़ने का स्पष्ट रास्ता')}</p>
          <h2 className='mt-3 text-3xl font-black leading-tight text-[#183f78] sm:text-4xl'>{t('A clearer way to move forward','आगे बढ़ने का अधिक स्पष्ट रास्ता')}</h2>
          <p className='mt-5 text-base leading-8 text-slate-600'>{t('Big decisions become easier when the information is clear. EYEPEK starts by understanding your requirement, explaining practical options and helping you prepare the right questions and documents. We aim to make every interaction clear, useful and transparent.','जब जानकारी स्पष्ट हो, तो बड़े फैसले लेना आसान होता है। EYEPEK आपकी ज़रूरत समझकर व्यावहारिक विकल्प बताने और सही सवाल व दस्तावेज़ तैयार करने में मदद करता है। हमारा प्रयास हर बातचीत को स्पष्ट, उपयोगी और पारदर्शी बनाना है।')}</p>

          <section className='relative z-10 mt-8 rounded-2xl border border-blue-100 bg-[#f4f8ff] px-5 py-9 sm:px-8 md:px-10'>
                <div className='mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr] md:items-center'>
                  <div className='rounded-2xl border border-blue-100 bg-white p-5 shadow-sm'>
                    <p className='text-3xl font-black tracking-tight text-[#174b88]'>13+ Years</p>
                    <p className='mt-1 text-sm font-bold text-slate-800'>Education Experience</p>
                    <p className='mt-1 text-xs leading-5 text-slate-500'>Student guidance, academic coordination and institutional documentation experience since 2013</p>
                  </div>
                  <div className='hidden h-14 w-px bg-blue-200 md:block' />
                  <div className='rounded-2xl border border-orange-100 bg-white p-5 shadow-sm'>
                    <p className='text-3xl font-black tracking-tight text-[#d97706]'>16+ Years</p>
                    <p className='mt-1 text-sm font-bold text-slate-800'>IT Experience</p>
                    <p className='mt-1 text-xs leading-5 text-slate-500'>Computer systems, software, networking and practical IT support experience since 2010</p>
                  </div>
                </div>
                <p className='mt-3 text-xs leading-5 text-slate-500'>{t('These figures describe professional experience in education and IT since the stated years; they are not student-count or placement claims.', 'ये आँकड़े बताए गए वर्षों से शिक्षा और IT क्षेत्र के पेशेवर अनुभव को दर्शाते हैं; ये विद्यार्थियों की संख्या या प्लेसमेंट के दावे नहीं हैं।')}</p>
              </section>
          <a href='/contact' className='mt-7 inline-flex items-center gap-2 rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'>{t('Start a conversation','बातचीत शुरू करें')}<FaArrowRight/></a>
        </div>
        <div className='grid gap-4 sm:grid-cols-2'>
          {[
            [FaComments,t('Clear communication','स्पष्ट बातचीत'),t('We begin by understanding your actual question or requirement.','हम आपकी वास्तविक ज़रूरत या सवाल को समझने से शुरुआत करते हैं।')],
            [FaClipboardList,t('Organised information','व्यवस्थित जानकारी'),t('We help break a large task into documents, questions and manageable steps.','हम बड़े काम को दस्तावेज़ों, सवालों और आसान चरणों में बाँटने में मदद करते हैं।')],
            [FaUniversity,t('Institution-aware guidance','संस्थान के अनुसार मार्गदर्शन'),t('We encourage you to verify current rules, eligibility, fees and decisions with the responsible institution.','हम संबंधित संस्थान से वर्तमान नियम, पात्रता, फीस और निर्णय की पुष्टि करने की सलाह देते हैं।')],
            [FaTools,t('Practical support','व्यावहारिक सहायता'),t('From education queries to technical service enquiries, we focus on useful next actions.','शिक्षा संबंधी सवालों से लेकर तकनीकी सेवाओं तक, हम उपयोगी अगले कदमों पर ध्यान देते हैं।')]
          ].map(([Icon,title,desc])=><div key={title} className='rounded-2xl border border-blue-100 bg-[#f8fbff] p-6'><span className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-[#2454b8]'><Icon/></span><h3 className='mt-4 text-lg font-extrabold text-[#183f78]'>{title}</h3><p className='mt-2 text-sm leading-7 text-slate-600'>{desc}</p></div>)}
        </div>
      </div>
    </section>

    <section id='your-next-step' className='bg-[#102b4e] px-5 py-14 text-white sm:px-8 md:px-10 md:py-16'>
      <div className='mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-center'>
        <div><p className='text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffbd59]'>{t('Ready when you are','जब आप तैयार हों')}</p><h2 className='mt-3 text-3xl font-black leading-tight text-white sm:text-4xl'>{t('Tell us what you are trying to achieve.','हमें बताएँ कि आप क्या करना चाहते हैं।')}</h2><p className='mt-4 max-w-3xl text-sm leading-7 text-blue-100 sm:text-base'>{t('Share your course interest, institution requirement or technical issue. Our team will help you understand the enquiry process and the next practical step.','अपनी कोर्स रुचि, संस्थान की ज़रूरत या तकनीकी समस्या साझा करें। हमारी टीम पूछताछ की प्रक्रिया और अगले व्यावहारिक कदम को समझने में मदद करेगी।')}</p></div>
        <div className='flex flex-wrap gap-3'><a href='/contact' className='rounded-xl bg-[#f5a623] px-6 py-4 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'>{t('Contact EYEPEK','EYEPEK से संपर्क करें')}</a><a href='https://wa.me/917004374250' target='_blank' rel='noreferrer' className='rounded-xl border border-white/30 px-6 py-4 font-bold text-white transition hover:bg-white/10'>{t('WhatsApp us','WhatsApp करें')}</a></div>
      </div>
    </section>

    <section id='faq' className='bg-white'>
      <div className='mx-auto max-w-7xl px-5 py-8 sm:px-8 md:px-10 md:py-10'>
        <div className='mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <p className='text-xs font-bold uppercase tracking-[0.16em] text-[#2864d7]'>{t("Quick answers","आम सवालों के जवाब")}</p>
            <h2 className='mt-1 text-2xl font-extrabold tracking-tight text-[#183f78] sm:text-3xl'>{t("Frequently asked questions","अक्सर पूछे जाने वाले सवाल")}</h2>
          </div>
          <a href='/contact' className='text-sm font-bold text-[#2864d7] hover:underline'>{t("Still have questions? Contact us","और सवाल हैं? संपर्क करें")} →</a>
        </div>
        <div className='grid gap-2 md:grid-cols-2'>
          {[
            [t('How can I get course and fee details?', 'कोर्स और फीस की जानकारी कैसे मिलेगी?'), t('Call the EYEPEK Support Team on 7004374250 for guidance on course information and where to confirm current availability and fees.', 'कोर्स की जानकारी और मौजूदा उपलब्धता व फीस की पुष्टि के सही तरीके के लिए EYEPEK Support Team को 7004374250 पर कॉल करें।')],
            [t('How do I ask about admission?', 'प्रवेश के बारे में कैसे पूछूँ?'), t('Call the admissions team or send an enquiry through the contact page.', 'प्रवेश टीम को कॉल करें या संपर्क पेज से सवाल भेजें।')],
            [t('What does admission guidance cover?', 'प्रवेश मार्गदर्शन में क्या शामिल है?'), t('Get guidance on course and college options, eligibility questions, application steps and documents. The institution makes the final admission decision.', 'कोर्स और कॉलेज विकल्प, पात्रता, आवेदन के चरण और दस्तावेज़ों पर मार्गदर्शन पाएँ। प्रवेश का अंतिम निर्णय संस्थान करता है।')],
            [t('Can I ask about a course not listed here?', 'क्या सूची में न होने वाले कोर्स के बारे में पूछ सकता हूँ?'), t('Yes. Add the course you are interested in to the enquiry form and ask our team.', 'हाँ। पूछताछ फ़ॉर्म में अपने कोर्स का नाम लिखें और हमारी टीम से पूछें।')],
            [t('What should I share when I enquire?', 'पूछताछ करते समय क्या जानकारी दें?'), t('Your name, phone number, course of interest and questions are a good start.', 'अपना नाम, फ़ोन नंबर, रुचि का कोर्स और सवाल साझा करें।')],
          ].map(([question, answer]) => (
            <details key={question} className='group rounded-lg border border-blue-100 bg-[#f8fbff] px-4 py-3 transition hover:border-blue-200 open:bg-white'>
              <summary className='cursor-pointer list-none pr-7 text-sm font-semibold leading-6 text-[#183f78] marker:hidden'>{question}<span className='float-right text-lg font-medium text-[#df8914] transition group-open:rotate-45' aria-hidden='true'>+</span></summary>
              <p className='mt-2 border-t border-blue-50 pt-2 text-sm leading-6 text-slate-600'>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </main>
  );
};

export default HomePage;
