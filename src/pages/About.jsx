import React from 'react';
import { useLanguage } from '../LanguageContext';
import { Link } from 'react-router-dom';
import {
  FaGraduationCap, FaUniversity, FaFileAlt, FaLaptop, FaTools,
  FaNetworkWired, FaArrowRight, FaBullseye, FaHandshake,
  FaClipboardCheck, FaCheckCircle, FaLightbulb
} from 'react-icons/fa';

const primaryServices = [
  {
    number: '01',
    icon: FaGraduationCap,
    title: 'Admission & Career Guidance',
    description: 'Make informed decisions about courses, colleges and your next academic step. We help students and families understand options and prepare for the admission process.',
    items: ['Course and college options', 'Eligibility and admission guidance', 'Application steps and document checklists'],
    href: '/services/education',
  },
  {
    number: '02',
    icon: FaUniversity,
    title: 'AICTE Documentation Support',
    description: 'Independent guidance for applicable AICTE-related documentation, institutional records, compliance preparation and renewal paperwork.',
    items: ['Applicable AICTE process guidance', 'Institutional and faculty documentation', 'Compliance and renewal preparation'],
    href: '/services/aicte-documentation',
  },
  {
    number: '03',
    icon: FaUniversity,
    title: 'College Affiliation Support',
    description: 'Process guidance for university affiliation, continuation of affiliation, institutional records and compliance documentation.',
    items: ['University affiliation guidance', 'College and institutional document checklists', 'Inspection-readiness and renewal support'],
    href: '/services/college-affiliation',
  },
  {
    number: '04',
    icon: FaLightbulb,
    title: 'Online Tutoring & Learning',
    description: 'Learning support for students and families looking for subject-based help and flexible online or offline tutoring options.',
    items: ['Subject-wise tutoring enquiries', 'Online and offline learning options', 'Student and tutor enquiries'],
    href: '/services/online-tutoring',
  },
];

const values = [
  { icon: FaBullseye, title: 'Clarity first', text: 'We listen carefully, explain requirements in simple language and help you understand the next step.' },
  { icon: FaClipboardCheck, title: 'Organised support', text: 'We turn complex requirements into practical steps, checklists and clearly arranged information.' },
  { icon: FaHandshake, title: 'Honest guidance', text: 'We set realistic expectations and explain what must be confirmed with an institution or authority.' },
];

const experience = [
  {
    years: '13+',
    label: 'Years in Education',
    since: 'Experience since 2013',
    detail: 'Student guidance, academic coordination and institutional documentation support.',
    color: 'border-blue-200 bg-blue-50',
  },
  {
    years: '16+',
    label: 'Years in IT',
    since: 'Experience since 2010',
    detail: 'Computer systems, software, networking and practical technology support.',
    color: 'border-orange-200 bg-orange-50',
  },
];

const About = () => {
  const { language } = useLanguage();
  const t = (english, hindi) => language === 'hi' ? hindi : english;
  return (
  <main className='min-h-screen overflow-hidden bg-white text-slate-800'>
    <section className='relative isolate bg-[#071a33] px-5 py-16 text-white sm:px-8 md:py-24'>
      <div className='absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl' aria-hidden='true' />
      <div className='absolute -bottom-32 left-1/3 -z-10 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl' aria-hidden='true' />
      <div className='mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_.85fr]'>
        <div>
          <p className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffbd59]'>{t('About EYEPEK', 'EYEPEK के बारे में')}</p>
          <h1 className='mt-6 max-w-3xl text-4xl font-black leading-[1.08] tracking-tight !text-white sm:text-5xl md:text-6xl' style={{ color: '#ffffff' }}>{t('Guidance that brings your next step into focus.', 'आपके अगले कदम को सही दिशा देने वाला मार्गदर्शन।')}</h1>
          <p className='mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg'>{t('EYEPEK is an Education & Technology Services platform focused on three core services: admission and career guidance for students, AICTE-related documentation support where applicable, and college affiliation process guidance for educational institutions. We also provide data and market research services, tutoring enquiries and practical IT support.', 'EYEPEK शिक्षा और टेक्नोलॉजी सेवाओं का प्लेटफॉर्म है। हम विद्यार्थियों को एडमिशन और करियर मार्गदर्शन, संस्थानों को लागू AICTE दस्तावेज़ों में सहायता और कॉलेज संबद्धता प्रक्रिया की जानकारी देते हैं। हम कॉलेज, यूनिवर्सिटी, कोर्स, बिज़नेस डेटा और मार्केट रिसर्च सेवाएँ भी प्रदान करते हैं।')}</p>
          <div className='mt-8 flex flex-wrap gap-3'>
            <Link to='/contact' className='inline-flex items-center gap-2 rounded-xl bg-[#f5a623] px-6 py-4 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'{t('Talk to EYEPEK', 'EYEPEK से बात करें')} <FaArrowRight /></Link>
            <Link to='/services/education' className='rounded-xl border border-white/25 bg-white/[0.06] px-6 py-4 font-bold text-white transition hover:bg-white/10'{t('Explore services', 'सेवाएँ देखें')}</Link>
          </div>
        </div>
        <div className='relative'>
          <div className='absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-400/25 to-orange-300/20 blur-2xl' aria-hidden='true' />
          <div className='relative rounded-[1.75rem] border border-white/15 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-sm sm:p-7'>
            <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-blue-200'{t('Experience you can draw on', 'आपके काम आने वाला अनुभव')}</p>
            <div className='mt-5 grid gap-3 sm:grid-cols-2'>
              {experience.map((item) => (
                <article key={item.label} className={`rounded-2xl border p-5 ${item.color}`}>
                  <p className='text-4xl font-black tracking-tight text-[#183f78]'>{item.years}</p>
                  <h2 className='mt-1 text-sm font-extrabold text-[#183f78]'>{item.label}</h2>
                  <p className='mt-1 text-xs font-bold text-slate-500'>{item.since}</p>
                  <p className='mt-3 text-sm leading-6 text-slate-700'>{item.detail}</p>
                </article>
              ))}
            </div>
            <p className='mt-4 text-xs leading-5 text-blue-200'{t('These figures refer to professional experience, not the age or incorporation date of EYEPEK.', 'ये आँकड़े पेशेवर अनुभव दर्शाते हैं, EYEPEK की स्थापना या पंजीकरण की तारीख नहीं।')}</p>
          </div>
        </div>
      </div>
    </section>

    <section className='px-5 py-16 sm:px-8 md:py-24'>
      <div className='mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20'>
        <div>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'{t('Who we are', 'हम कौन हैं')}</p>
          <h2 className='mt-3 text-3xl font-black leading-tight text-[#183f78] sm:text-4xl'{t('Admission guidance, AICTE documentation and college affiliation support.', 'एडमिशन मार्गदर्शन, AICTE दस्तावेज़ और कॉलेज संबद्धता सहायता।')}</h2>
        </div>
        <div className='space-y-5 text-base leading-8 text-slate-600'>
          <p>{t('Important decisions often come with paperwork, deadlines and questions. A student may need help comparing courses. A college may need to organise institutional records. A family or business may need dependable help with a computer or network issue.', 'महत्वपूर्ण फैसलों के साथ दस्तावेज़, समय-सीमा और कई सवाल जुड़े होते हैं। विद्यार्थियों को कोर्स की तुलना, कॉलेजों को संस्थागत रिकॉर्ड व्यवस्थित करने और व्यवसायों को तकनीकी सहायता की आवश्यकता हो सकती है।')}</p>
          <p>{t('EYEPEK aims to make that starting point simpler. We understand the requirement, help organise the information, explain the process and point out what should be verified with the responsible institution, authority or service professional.', 'EYEPEK शुरुआत को आसान बनाने का प्रयास करता है। हम आपकी आवश्यकता समझते हैं, जानकारी व्यवस्थित करते हैं, प्रक्रिया समझाते हैं और बताते हैं कि संबंधित संस्था या प्राधिकरण से क्या सत्यापित करना चाहिए।')}</p>
          <p>{t('Our focus is not complicated promises. It is clear communication, useful guidance and a practical way forward.', 'हमारा उद्देश्य बड़े वादे करना नहीं, बल्कि स्पष्ट संवाद, उपयोगी मार्गदर्शन और आगे बढ़ने का व्यावहारिक रास्ता देना है।')}</p>
        </div>
      </div>
      <div className='mx-auto mt-12 grid max-w-7xl gap-4 md:grid-cols-3'>
        {values.map((value) => {
          const Icon = value.icon;
          return <article key={value.title} className='rounded-2xl border border-slate-200 bg-[#fbfdff] p-6 sm:p-7'>
            <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-[#2454b8]'><Icon /></span>
            <h3 className='mt-5 text-lg font-extrabold text-[#183f78]'>{value.title}</h3>
            <p className='mt-2 text-sm leading-7 text-slate-600'>{value.text}</p>
          </article>;
        })}
      </div>
    </section>

    <section className='bg-[#f4f8ff] px-5 py-16 sm:px-8 md:py-24'>
      <div className='mx-auto max-w-7xl'>
        <div className='max-w-3xl'>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'{t('Our core services', 'हमारी मुख्य सेवाएँ')}</p>
          <h2 className='mt-3 text-3xl font-black leading-tight text-[#183f78] sm:text-4xl'{t('Three ways we help you move forward.', 'तीन तरीकों से हम आपकी मदद करते हैं।')}</h2>
          <p className='mt-4 text-base leading-8 text-slate-600'>{t('Start with the area that best matches your requirement. If you are unsure, tell us what you need and we will help you find the right starting point.', 'अपनी आवश्यकता के अनुसार सेवा चुनें। यदि तय नहीं कर पा रहे हैं, तो हमें बताइए—हम सही शुरुआत चुनने में मदद करेंगे।')}</p>
        </div>
        <div className='mt-9 grid gap-5 lg:grid-cols-3'>
          {primaryServices.map((service) => {
            const Icon = service.icon;
            return <article key={service.number} className='group flex h-full flex-col rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7'>
              <div className='flex items-center justify-between'>
                <span className='flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl text-[#2454b8]'><Icon /></span>
                <span className='text-sm font-black tracking-[0.15em] text-slate-300'>{service.number}</span>
              </div>
              <h3 className='mt-6 text-xl font-black leading-snug text-[#183f78]'>{service.title}</h3>
              <p className='mt-3 text-sm leading-7 text-slate-600'>{service.description}</p>
              <ul className='mt-5 flex-1 space-y-3'>
                {service.items.map((item) => <li key={item} className='flex gap-2 text-sm leading-6 text-slate-700'><FaCheckCircle className='mt-1 shrink-0 text-emerald-600' />{item}</li>)}
              </ul>
              <Link to={service.href} className='mt-7 inline-flex items-center gap-2 border-t border-slate-100 pt-5 text-sm font-extrabold text-[#2454b8] group-hover:text-orange-600'>Learn more <FaArrowRight /></Link>
            </article>;
          })}
        </div>
      </div>
    </section>

    <section className='px-5 py-16 sm:px-8 md:py-20'>
      <div className='mx-auto max-w-7xl'>
        <div className='grid gap-8 rounded-[1.75rem] bg-[#071a33] p-7 text-white sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center'>
          <div>
            <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffbd59]'{t('Additional support', 'अतिरिक्त सहायता')}</p>
            <h2 className='mt-3 text-3xl font-black leading-tight sm:text-4xl'{t('Technology and everyday service support.', 'टेक्नोलॉजी और रोज़मर्रा की सेवाओं में सहायता।')}</h2>
            <p className='mt-4 text-sm leading-7 text-blue-100'>{t('Alongside our core education services, EYEPEK also helps with common technology and selected home or workplace service enquiries.', 'शिक्षा सेवाओं के साथ EYEPEK सामान्य टेक्नोलॉजी, घर और कार्यस्थल से जुड़ी चुनिंदा सेवाओं की पूछताछ में भी मदद करता है।')}</p>
            <Link to='/services/it-support' className='mt-6 inline-flex items-center gap-2 font-extrabold text-[#ffbd59] hover:text-white'{t('Explore IT support', 'IT सहायता देखें')} <FaArrowRight /></Link>
          </div>
          <div className='grid gap-3 sm:grid-cols-2'>
            {[
              [FaLaptop, 'Computer & laptop support', 'Troubleshooting, Windows and software setup.'],
              [FaNetworkWired, 'Networking & printers', 'Wi-Fi, LAN, printer and CCTV assistance.'],
              [FaTools, 'Office IT support', 'System setup, maintenance and support enquiries.'],
              [FaFileAlt, 'Documentation assistance', 'Organising business records and project documents.'],
            ].map(([Icon, title, text]) => <div key={title} className='rounded-xl border border-white/15 bg-white/[0.06] p-5'>
              <Icon className='text-xl text-[#ffbd59]' />
              <h3 className='mt-3 font-extrabold text-white'>{title}</h3>
              <p className='mt-2 text-sm leading-6 text-blue-100'>{text}</p>
            </div>)}
          </div>
        </div>
      </div>
    </section>

    <section className='bg-[#f8fafc] px-5 py-16 sm:px-8 md:py-20'>
      <div className='mx-auto max-w-7xl'>
        <div className='max-w-3xl'>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'{t('How we work', 'हम कैसे काम करते हैं')}</p>
          <h2 className='mt-3 text-3xl font-black text-[#183f78] sm:text-4xl'{t('Simple steps. Clear communication.', 'आसान चरण। स्पष्ट बातचीत।')}</h2>
        </div>
        <div className='mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {[
            ['01', 'Listen', 'We understand your goal and current requirement.'],
            ['02', 'Clarify', 'We explain relevant options, information and documents.'],
            ['03', 'Organise', 'We help arrange questions, records and next steps.'],
            ['04', 'Move forward', 'You know what to do next and what to verify.'],
          ].map(([number, title, description]) => <article key={number} className='rounded-2xl border border-slate-200 bg-white p-5 sm:p-6'>
            <p className='text-sm font-black tracking-[0.15em] text-orange-600'>{number}</p>
            <h3 className='mt-3 text-lg font-extrabold text-[#183f78]'>{title}</h3>
            <p className='mt-2 text-sm leading-7 text-slate-600'>{description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className='px-5 py-12 sm:px-8'>
      <div className='mx-auto max-w-7xl rounded-2xl border border-orange-200 bg-orange-50/70 p-6 sm:p-8'>
        <div className='flex items-start gap-3'>
          <FaClipboardCheck className='mt-1 shrink-0 text-xl text-orange-700' />
          <div>
            <h2 className='text-lg font-extrabold text-[#183f78]'{t('A clear note about our services', 'हमारी सेवाओं के बारे में जरूरी जानकारी')}</h2>
            <p className='mt-2 text-sm leading-7 text-slate-700'>{t('EYEPEK provides guidance, documentation assistance and support services. We are not a university, college, AICTE or government regulator. Admission, affiliation, recognition, approval, inspection and licensing decisions are made only by the relevant institution or competent authority. Always verify current official requirements, eligibility, fees and deadlines with the responsible authority.', 'EYEPEK मार्गदर्शन और दस्तावेज़ सहायता प्रदान करता है। हम विश्वविद्यालय, कॉलेज, AICTE या सरकारी नियामक नहीं हैं। एडमिशन, संबद्धता, मान्यता और अनुमोदन का निर्णय संबंधित संस्था या सक्षम प्राधिकरण ही लेते हैं। वर्तमान नियम, पात्रता, शुल्क और तारीखें आधिकारिक स्रोत से जाँचें।')}</p>
          </div>
        </div>
      </div>
    </section>

    <section className='px-5 pb-16 pt-4 sm:px-8 md:pb-24'>
      <div className='mx-auto flex max-w-7xl flex-col gap-6 rounded-[1.75rem] bg-[#071a33] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between'>
        <div className='max-w-3xl'>
          <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffbd59]'{t("Let's get started", 'शुरुआत करें')}</p>
          <h2 className='mt-3 text-3xl font-black leading-tight sm:text-4xl'{t('Tell us what you need help with.', 'बताइए आपको किस सहायता की आवश्यकता है।')}</h2>
          <p className='mt-3 text-sm leading-7 text-blue-100 sm:text-base'>{t('Whether it is a course, a college requirement or a technology issue, start a conversation with EYEPEK.', 'कोर्स, कॉलेज की आवश्यकता या टेक्नोलॉजी समस्या—EYEPEK से बातचीत शुरू करें।')}</p>
        </div>
        <Link to='/contact' className='inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#f5a623] px-6 py-4 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'{t('Contact EYEPEK', 'EYEPEK से संपर्क करें')} <FaArrowRight /></Link>
      </div>
    </section>
  </main>
  );
};

export default About;
