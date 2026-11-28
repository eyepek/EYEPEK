import React from 'react';
import { BookOpen, GraduationCap, ClipboardCheck, Compass, Headphones, ShieldCheck, ArrowUpRight, LogOut, UserRound, Clock3, Sparkles } from 'lucide-react';

const items = [
  { icon: Compass, title: 'Find your course', text: 'Explore BBA, BCA, MBA, MCA and other study pathways.', href: '/course-finder', action: 'Explore courses', tone: 'blue' },
  { icon: ClipboardCheck, title: 'Admission checklist', text: 'Prepare the documents and questions to confirm before applying.', href: '/admission-checklist', action: 'View checklist', tone: 'orange' },
  { icon: Headphones, title: 'Ask EYEPEK for guidance', text: 'Get help with course choices, admission steps and documents.', href: '/contact?service=Admission%20guidance', action: 'Send an enquiry', tone: 'violet' },
  { icon: BookOpen, title: 'Online tutoring', text: 'Register your interest in subject and computer learning support.', href: '/services/online-tutoring', action: 'Explore tutoring', tone: 'green' }
];

export default function StudentDashboard({ user, onLogout }) {
  const firstName = String(user?.fullName || 'Learner').trim().split(/\\s+/)[0];
  return (
    <div className='learning-app student-portal'>
      <header className='student-topbar'>
        <a className='student-brand' href='/learning'><span className='student-brand-mark'>E<span>+</span></span><span><b>EYEPEK</b><small>LEARNING PORTAL</small></span></a>
        <div className='student-top-actions'><span className='student-secure'><ShieldCheck size={15}/> Secure student account</span><button onClick={onLogout} className='student-logout'><LogOut size={15}/> Sign out</button></div>
      </header>
      <main className='student-main'>
        <section className='student-hero'>
          <div className='student-hero-copy'><span className='student-kicker'><Sparkles size={14}/> YOUR LEARNING JOURNEY</span><h1>Welcome, {firstName}.</h1><p>Your next step starts with the right course information. Explore your options, prepare your documents and reach out when you need guidance.</p><div className='student-hero-actions'><a href='/course-finder'>Find your course <ArrowUpRight size={16}/></a><a href='/admission-checklist'>Admission checklist</a></div></div>
          <div className='student-hero-art'><div className='student-orbit student-orbit-one'/><div className='student-orbit student-orbit-two'/><div className='student-cap'><GraduationCap size={58}/></div><span className='student-float student-float-top'><BookOpen size={15}/> Learn</span><span className='student-float student-float-bottom'><ShieldCheck size={15}/> Grow with confidence</span></div>
        </section>
        <section className='student-welcome-row'><div><span className='student-eyebrow'>YOUR WORKSPACE</span><h2>What would you like to do today?</h2><p>Choose a service to continue. Official admission decisions and fees are confirmed by the institution.</p></div><div className='student-profile-chip'><span><UserRound size={18}/></span><div><b>{user?.fullName}</b><small>{user?.email}</small></div></div></section>
        <section className='student-action-grid'>{items.map(({icon:Icon,title,text,href,action,tone})=><article className={'student-action-card '+tone} key={title}><span className='student-action-icon'><Icon size={22}/></span><h3>{title}</h3><p>{text}</p><a href={href}>{action} <ArrowUpRight size={15}/></a></article>)}</section>
        <section className='student-status-panel'><div className='student-status-icon'><Clock3 size={20}/></div><div><b>Your learning tools are being expanded</b><p>Course discovery, session booking, live classroom and assignment tracking will appear here as those services are released. We will show real activity here once it is connected to your account.</p></div><span className='student-status-tag'>In development</span></section>
        <footer className='student-footer'><span>© {new Date().getFullYear()} EYEPEK Learning</span><a href='/contact'>Need help? Contact EYEPEK</a></footer>
      </main>
    </div>
  );
}
