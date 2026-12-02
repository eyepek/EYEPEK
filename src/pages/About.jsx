import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaUniversity, FaFileAlt, FaLaptop, FaTools, FaNetworkWired, FaArrowRight, FaBullseye, FaHandshake, FaClipboardCheck, FaLightbulb } from 'react-icons/fa';

const serviceGroups = [
  {
    icon: FaGraduationCap,
    title: 'Education, Course Selection & Admission Guidance',
    intro: 'Choosing a course or planning an admission can feel confusing when information is spread across different sources. EYEPEK helps students and families understand their options, prepare questions and organise the next steps.',
    items: ['Course and career option discussions', 'BBA, BCA, MBA, MCA and nursing course enquiries', 'Eligibility and admission-process guidance', 'College and course comparison support', 'Application steps, timelines and document checklists'],
  },
  {
    icon: FaUniversity,
    title: 'College Affiliation & Institutional Support',
    intro: 'Educational institutions often need to organise extensive records before approaching a university or other competent authority. We help make the documentation process clearer and more manageable.',
    items: ['University affiliation process guidance', 'New college and programme documentation preparation', 'Institutional records and supporting document organisation', 'Faculty and staff file documentation support', 'Infrastructure, library, laboratory and facility record checklists', 'Inspection preparation and official-submission coordination checklists'],
  },
  {
    icon: FaFileAlt,
    title: 'AICTE, Compliance, Renewal & Documentation',
    intro: 'We help institutions understand applicable paperwork and arrange supporting records in a structured way. The latest official notification and checklist from the relevant authority always take precedence.',
    items: ['AICTE-related paperwork guidance, where applicable', 'Approval and extension-of-approval document organisation', 'Compliance records and evidence checklists', 'Affiliation and approval renewal paperwork support', 'Faculty qualification and experience record organisation', 'Institutional declarations, reports, registers and supporting files'],
  },
  {
    icon: FaLaptop,
    title: 'Computer, Laptop & Software Support',
    intro: 'Practical technology assistance for students, individuals, homes, offices and small businesses—whether setting up a device or resolving an everyday technical issue.',
    items: ['Desktop and laptop troubleshooting', 'Hardware diagnosis and repair coordination', 'Windows installation and configuration', 'Software installation, updates and troubleshooting', 'System setup, performance checks and basic maintenance', 'Data backup guidance and safe device-use support'],
  },
  {
    icon: FaNetworkWired,
    title: 'Printer, Wi-Fi, Networking & IT Infrastructure',
    intro: 'Support for common home and workplace technology requirements, with a focus on reliable setup, clear troubleshooting and maintenance planning.',
    items: ['Printer installation, configuration and troubleshooting', 'Wi-Fi router setup and connectivity support', 'LAN and office networking assistance', 'CCTV camera setup and support', 'Server and office IT equipment support', 'Remote technical assistance and AMC/maintenance enquiries'],
  },
  {
    icon: FaTools,
    title: 'Home, Office & Business Support',
    intro: 'A convenient enquiry point for selected home and workplace requirements. Service coverage and technician availability are confirmed before work is scheduled.',
    items: ['Home electrical, plumbing and installation enquiries', 'Fan, light and appliance installation support', 'AC and home maintenance enquiries', 'Office IT setup and maintenance', 'Business documentation and project-report assistance', 'Service coordination for homes, offices and small businesses'],
  },
];

const experience = [
  {
    years: '13+ Years',
    since: 'Since 2013',
    title: 'Education Experience',
    description: 'Experience across education guidance, student support, academic coordination and institutional documentation—helping learners and institutions understand requirements and prepare for their next steps.',
    points: ['Student and admission guidance', 'Academic and institutional coordination', 'College documentation and process support'],
    style: 'border-blue-200 bg-blue-50/70 text-[#174b88]',
  },
  {
    years: '16+ Years',
    since: 'Since 2010',
    title: 'IT Experience',
    description: 'Experience across computer systems, software, troubleshooting and practical technology support for everyday users and workplace environments.',
    points: ['Computer, software and system support', 'Networking, printer and infrastructure assistance', 'Practical troubleshooting and maintenance'],
    style: 'border-orange-200 bg-orange-50/70 text-[#b96808]',
  },
];

const About = () => (
  <main className='min-h-screen bg-white text-slate-800'>
    <section className='relative isolate overflow-hidden bg-[#071a33] px-5 py-16 text-white sm:px-8 md:py-24'>
      <div className='absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl' aria-hidden='true' />
      <div className='absolute -bottom-32 left-1/4 -z-10 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl' aria-hidden='true' />
      <div className='mx-auto max-w-6xl'>
        <p className='text-xs font-extrabold uppercase tracking-[0.22em] text-[#ffbd59]'>About EYEPEK</p>
        <h1 className='mt-4 max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl'>Education and technology support, made easier to navigate.</h1>
        <p className='mt-6 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg'>EYEPEK is an Education & Technology Services platform created to make important processes easier to understand and act on. We bring student guidance, institutional documentation support and practical IT services together—so individuals, families, colleges and businesses can start with one clear conversation.</p>
        <div className='mt-8 flex flex-wrap gap-3'>
          <Link to='/contact' className='rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'>Talk to EYEPEK</Link>
          <Link to='/services/education' className='rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 font-bold text-white transition hover:bg-white/15'>Explore our services</Link>
        </div>
        <div className='mt-12 grid gap-3 sm:grid-cols-2'>
          {experience.map((item) => (
            <article key={item.title} className={`rounded-2xl border p-5 sm:p-6 ${item.style}`}>
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <p className='text-4xl font-black tracking-tight'>{item.years}</p>
                <span className='rounded-full bg-white/80 px-3 py-1 text-xs font-extrabold'>{item.since}</span>
              </div>
              <h2 className='mt-2 text-lg font-extrabold text-[#183f78]'>{item.title}</h2>
              <p className='mt-2 text-sm leading-7 text-slate-700'>{item.description}</p>
            </article>
          ))}
        </div>
        <p className='mt-4 text-xs leading-5 text-blue-200'>These figures describe professional experience in education and IT, not the age or incorporation date of EYEPEK.</p>
      </div>
    </section>

    <section className='mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20'>
      <div className='max-w-3xl'>
        <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>Who we are</p>
        <h2 className='mt-3 text-3xl font-black leading-tight text-[#183f78] sm:text-4xl'>One place to begin. Clearer steps to move forward.</h2>
        <p className='mt-5 text-base leading-8 text-slate-600'>Finding the right course, preparing a college file or solving a technology problem can involve multiple steps and different sources of information. EYEPEK aims to simplify that starting point. We listen to the requirement, help organise the information, explain the process in practical language and identify what should be checked with the responsible institution, authority or service professional.</p>
        <p className='mt-4 text-base leading-8 text-slate-600'>Our role is to make the process more understandable—not to replace the decision-makers. We value clear communication, realistic expectations and useful guidance at every stage.</p>
      </div>
      <div className='mt-10 grid gap-4 md:grid-cols-3'>
        <article className='rounded-2xl border border-blue-100 bg-[#f8fbff] p-6'>
          <FaBullseye className='text-2xl text-blue-700' />
          <h3 className='mt-4 text-lg font-extrabold text-[#183f78]'>Our Purpose</h3>
          <p className='mt-2 text-sm leading-7 text-slate-600'>To make education-related decisions, institutional paperwork and everyday technology needs easier to understand and manage.</p>
        </article>
        <article className='rounded-2xl border border-blue-100 bg-[#f8fbff] p-6'>
          <FaLightbulb className='text-2xl text-blue-700' />
          <h3 className='mt-4 text-lg font-extrabold text-[#183f78]'>Our Approach</h3>
          <p className='mt-2 text-sm leading-7 text-slate-600'>Understand first, explain clearly, organise the next steps and encourage verification from the right official source.</p>
        </article>
        <article className='rounded-2xl border border-blue-100 bg-[#f8fbff] p-6'>
          <FaHandshake className='text-2xl text-blue-700' />
          <h3 className='mt-4 text-lg font-extrabold text-[#183f78]'>Our Commitment</h3>
          <p className='mt-2 text-sm leading-7 text-slate-600'>Honest communication, practical support and transparent expectations—without promising outcomes that depend on others.</p>
        </article>
      </div>
    </section>

    <section className='bg-[#f4f8ff] px-5 py-14 sm:px-8 md:py-20'>
      <div className='mx-auto max-w-6xl'>
        <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>Experience in practice</p>
        <h2 className='mt-3 max-w-3xl text-3xl font-black leading-tight text-[#183f78] sm:text-4xl'>Experience that connects education and technology.</h2>
        <p className='mt-4 max-w-3xl text-base leading-8 text-slate-600'>The two experience areas complement each other. Education support often depends on organised records, digital tools and reliable systems. Technology support, in turn, works best when the user’s real requirement is understood. This combined perspective helps us approach enquiries in a structured and practical way.</p>
        <div className='mt-8 grid gap-5 md:grid-cols-2'>
          {experience.map((item) => (
            <article key={item.title} className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8'>
              <p className='text-sm font-extrabold uppercase tracking-[0.12em] text-orange-600'>{item.since}</p>
              <h3 className='mt-2 text-2xl font-black text-[#183f78]'>{item.title}</h3>
              <p className='mt-3 text-sm leading-7 text-slate-600'>{item.description}</p>
              <ul className='mt-5 space-y-2'>{item.points.map((point) => <li key={point} className='flex gap-2 text-sm leading-6 text-slate-700'><FaArrowRight className='mt-1 shrink-0 text-orange-500' />{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className='mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20'>
      <div className='max-w-3xl'>
        <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-orange-600'>What we do</p>
        <h2 className='mt-3 text-3xl font-black text-[#183f78] sm:text-4xl'>Services for learners, institutions and everyday technology needs.</h2>
        <p className='mt-4 text-base leading-8 text-slate-600'>Our services are organised into clear areas. Choose the one that matches your requirement, or contact us if you are not sure where to begin.</p>
      </div>
      <div className='mt-8 grid gap-5 md:grid-cols-2'>
        {serviceGroups.map((group) => {
          const Icon = group.icon;
          return <article key={group.title} className='rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md'>
            <div className='flex items-center gap-3'><span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-800'><Icon /></span><h3 className='text-lg font-extrabold text-[#183f78]'>{group.title}</h3></div>
            <p className='mt-4 text-sm leading-7 text-slate-600'>{group.intro}</p>
            <ul className='mt-4 space-y-2'>{group.items.map(item => <li key={item} className='flex gap-2 text-sm leading-6 text-slate-700'><FaArrowRight className='mt-1 shrink-0 text-orange-500' />{item}</li>)}</ul>
          </article>;
        })}
      </div>
    </section>

    <section className='bg-[#102b4e] px-5 py-14 text-white sm:px-8 md:py-16'>
      <div className='mx-auto max-w-6xl'>
        <div className='grid gap-8 md:grid-cols-[1fr_auto] md:items-center'>
          <div>
            <p className='text-xs font-extrabold uppercase tracking-[0.18em] text-[#ffbd59]'>Our way of working</p>
            <h2 className='mt-3 text-3xl font-black sm:text-4xl'>A clear process, from the first enquiry.</h2>
            <p className='mt-4 max-w-3xl text-sm leading-7 text-blue-100 sm:text-base'>We begin by understanding your goal, clarify the information and documents involved, explain the practical next steps and help you identify what needs confirmation from the relevant authority or service provider.</p>
          </div>
          <Link to='/contact' className='inline-flex items-center justify-center gap-2 rounded-xl bg-[#f5a623] px-6 py-4 font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'>Start an enquiry <FaArrowRight /></Link>
        </div>
        <div className='mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
          {[
            ['01', 'Listen', 'Understand your goal and current situation.'],
            ['02', 'Clarify', 'Identify the relevant steps and information.'],
            ['03', 'Organise', 'Prepare questions, records and checklists.'],
            ['04', 'Move forward', 'Know what to do next and what to verify.'],
          ].map(([number, title, description]) => <div key={number} className='rounded-xl border border-white/15 bg-white/[0.06] p-5'><p className='text-sm font-black text-[#ffbd59]'>{number}</p><h3 className='mt-2 font-extrabold text-white'>{title}</h3><p className='mt-2 text-sm leading-6 text-blue-100'>{description}</p></div>)}
        </div>
      </div>
    </section>

    <section className='mx-auto max-w-6xl px-5 py-12 sm:px-8'>
      <div className='rounded-2xl border border-orange-200 bg-orange-50/70 p-6 sm:p-8'>
        <div className='flex items-start gap-3'><FaClipboardCheck className='mt-1 shrink-0 text-xl text-orange-700' /><div>
          <h2 className='text-xl font-extrabold text-[#183f78]'>Important information</h2>
          <p className='mt-3 text-sm leading-7 text-slate-700'>EYEPEK provides guidance, documentation assistance and support services. EYEPEK is not a university, college, AICTE or government regulator. Admission, affiliation, recognition, approval, inspection and licensing decisions are made only by the relevant institution or competent authority. Requirements can change, so customers should verify the latest official rules, eligibility, fees and deadlines before making payments or submitting applications. Service coverage, availability and charges are confirmed individually.</p>
        </div></div>
      </div>
    </section>

    <section className='mx-auto max-w-6xl px-5 pb-16 sm:px-8'>
      <div className='flex flex-col gap-5 rounded-2xl bg-[#071a33] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-9'>
        <div><h2 className='text-2xl font-black sm:text-3xl'>Have a course, college or technology requirement?</h2><p className='mt-2 text-sm leading-7 text-blue-100'>Tell us what you are trying to achieve. We will help you understand the enquiry process and the next practical step.</p></div>
        <Link to='/contact' className='shrink-0 rounded-xl bg-[#f5a623] px-6 py-3.5 text-center font-extrabold text-[#102b4e] transition hover:bg-[#ffc15c]'>Contact EYEPEK</Link>
      </div>
    </section>
  </main>
);

export default About;
