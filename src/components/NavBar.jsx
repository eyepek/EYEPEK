import React, { useEffect, useState } from 'react';
import { IoMdMenu } from 'react-icons/io';
import { FaFacebookF, FaYoutube, FaChevronDown, FaPhone, FaGraduationCap, FaArrowRight } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import InstallAppButton from './InstallAppButton';
import { useLanguage } from '../LanguageContext';

const serviceLinks = [
  { label: 'Admission & Career Guidance', labelHi: 'एडमिशन और करियर मार्गदर्शन', to: '/services/education' },
  { label: 'AICTE Documentation Support', labelHi: 'AICTE दस्तावेज़ सहायता', to: '/services/aicte-documentation' },
  { label: 'College Affiliation Support', labelHi: 'कॉलेज संबद्धता सहायता', to: '/services/college-affiliation' },
  { label: 'Online Tutoring', labelHi: 'ऑनलाइन ट्यूटरिंग', to: '/services/online-tutoring' },
  { label: 'IT & Technology Services', labelHi: 'आईटी और टेक्नोलॉजी सेवाएँ', to: '/services/it-support' },
  { label: 'Data Providing & Information Services', labelHi: 'डेटा उपलब्ध कराने और सूचना सेवाएँ', to: '/services/data-providing-services' },
  { label: 'Other Services', labelHi: 'अन्य सेवाएँ', to: '/services/home-services' },
];

const NavBar = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));
  const navClass = (path) => `group relative inline-flex items-center rounded-full px-3.5 py-2.5 text-[13px] font-bold tracking-[-0.01em] transition-all duration-200 ${isActive(path) ? 'bg-[#eaf3ff] text-[#0754a2] shadow-[inset_0_0_0_1px_rgba(15,91,164,0.08)]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0754a2]'}`;
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [journeyOpen, setJourneyOpen] = useState(false);
  useEffect(() => { closeMenu(); }, [location.pathname]);
  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') closeMenu(); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const closeMenu = () => {
    setIsOpen(false);
    setServicesOpen(false);
    setJourneyOpen(false);
  };

  return (
    <header className='sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 shadow-[0_10px_35px_rgba(15,39,75,0.07)] backdrop-blur-2xl'>
      <div className={`${isScrolled ? 'hidden' : 'block'} border-b border-[#244a78] bg-[#123b72] px-4 text-white sm:px-6 md:px-10`}>
        <div className='mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 py-2 sm:flex-row sm:justify-between sm:gap-3'>
          <p className='text-center text-xs font-semibold tracking-wide text-blue-50 sm:text-sm'>{t('Admission Guidance · AICTE Documentation · College Affiliation', 'एडमिशन मार्गदर्शन · AICTE दस्तावेज़ · कॉलेज संबद्धता')}</p>
          <div className='flex flex-wrap items-center justify-center gap-3 sm:gap-5'>
            <a href='https://www.youtube.com/@eyepek' target='_blank' rel='noreferrer' aria-label='Visit EYEPEK on YouTube (opens in a new tab)' className='inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#ffb84d]'>
              <FaYoutube aria-hidden='true' className='h-[18px] w-[18px] text-[#ff3b30]' /><span>{t('YouTube', 'यूट्यूब')}</span>
            </a>
            <a href='https://www.facebook.com/share/1E6U716f8p/' target='_blank' rel='noreferrer' aria-label='Visit EYEPEK on Facebook (opens in a new tab)' className='inline-flex items-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#dbeafe]'>
              <span className='inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1877F2] text-white'><FaFacebookF aria-hidden='true' className='h-3.5 w-3.5' /></span><span>{t('Facebook', 'फेसबुक')}</span>
            </a>
            <a href='tel:7004374250' className='inline-flex items-center gap-2 rounded-full bg-[#f28c28] px-4 py-2.5 text-sm font-extrabold text-[#123b72] shadow-md shadow-black/10 transition hover:bg-[#ffb84d]'>
              <FaPhone aria-hidden='true' className='h-3.5 w-3.5' />{t('Call: 7004374250', 'कॉल: 7004374250')}
            </a>
          </div>
        </div>
      </div>
      <div className='mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2 sm:px-6 md:px-8 lg:gap-4 lg:px-8 xl:px-10'>
        <Link to='/' onClick={closeMenu} aria-label='EYEPEK home' className='shrink-0'>
          <img src='/images/eyepek-logo.svg' alt='EYEPEK' className='block h-auto w-[154px] sm:w-[175px] md:w-[190px] lg:w-[190px] xl:w-[205px]' />
        </Link>
        <div className='inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 shadow-sm' aria-label={t('Choose language', 'भाषा चुनें')}>
          <button type='button' onClick={() => setLanguage('en')} aria-pressed={language === 'en'} className={`rounded-full px-2.5 py-2 text-xs font-bold transition ${language === 'en' ? 'bg-[#123b72] text-white shadow-sm' : 'text-slate-600 hover:text-[#123b72]'}`}>EN</button>
          <button type='button' onClick={() => setLanguage('hi')} aria-pressed={language === 'hi'} className={`rounded-full px-2.5 py-2 text-xs font-bold transition ${language === 'hi' ? 'bg-[#123b72] text-white shadow-sm' : 'text-slate-600 hover:text-[#123b72]'}`}>हिंदी</button>
        </div>
        <button type='button' aria-label={isOpen ? 'Close navigation' : 'Open navigation'} aria-controls='primary-navigation' aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className='inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-950 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 lg:hidden'>
          <IoMdMenu aria-hidden='true' className='h-7 w-7' />
        </button>
        <nav id='primary-navigation' className={`${isOpen ? 'flex' : 'hidden'} absolute left-0 top-full max-h-[calc(100dvh-64px)] w-full flex-col gap-1 overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 font-semibold text-blue-950 shadow-xl sm:px-6 lg:max-h-none lg:overflow-visible lg:static lg:flex lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:gap-0.5 xl:gap-1 lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:shadow-none`}>
          <Link to='/' onClick={() => { closeMenu(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={navClass('/')}>{t('Home', 'होम')}</Link>
          <Link to='/about' onClick={closeMenu} className={navClass('/about')}>{t('About', 'हमारे बारे में')}</Link>
          <a href='/#business-divisions' onClick={closeMenu} className='inline-flex w-full items-center rounded-full px-3.5 py-2.5 text-[13px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-[#0754a2] lg:w-auto'>{t('Divisions', 'विभाग')}</a>
          <div className='relative w-full lg:w-auto'>
            <button type='button' onClick={() => { setServicesOpen(!servicesOpen); setJourneyOpen(false); }} aria-expanded={servicesOpen} aria-controls='services-dropdown' className='inline-flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2.5 text-[13px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-[#0754a2] lg:w-auto'>
              {t('Services', 'सेवाएँ')} <FaChevronDown aria-hidden='true' className={`h-3 w-3 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            <div id='services-dropdown' className={`${servicesOpen ? 'block' : 'hidden'} mt-2 max-h-[60vh] overflow-y-auto rounded-xl border border-slate-200 bg-white py-2 shadow-xl lg:absolute lg:left-0 lg:top-full lg:mt-2 lg:max-h-none lg:w-72`}>
              {serviceLinks.map(service => <Link key={service.to} to={service.to} onClick={closeMenu} className='mx-2 my-1 block rounded-lg px-4 py-3 text-sm font-medium text-blue-950 transition hover:bg-orange-50 hover:text-orange-700'>{t(service.label, service.labelHi)}</Link>)}
              <Link to='/contact' onClick={closeMenu} className='mx-2 my-1 block rounded-lg bg-orange-50 px-4 py-3 text-sm font-bold text-orange-700'>{t('Ask about a service', 'सेवा के बारे में पूछें')} →</Link>
            </div>
          </div>
          <div className='relative w-full lg:w-auto'>
            <button type='button' onClick={() => { setJourneyOpen(!journeyOpen); setServicesOpen(false); }} aria-expanded={journeyOpen} aria-controls='resources-dropdown' className='inline-flex w-full items-center justify-between gap-2 rounded-full px-3.5 py-2.5 text-[13px] font-bold text-slate-700 transition hover:bg-slate-50 hover:text-[#0754a2] lg:w-auto'>
              {t('Resources', 'संसाधन')} <FaChevronDown aria-hidden='true' className={`h-3 w-3 transition-transform ${journeyOpen ? 'rotate-180' : ''}`} />
            </button>
            <div id='resources-dropdown' className={`${journeyOpen ? 'block' : 'hidden'} mt-2 rounded-xl border border-slate-200 bg-white py-2 shadow-xl lg:absolute lg:right-0 lg:top-full lg:mt-2 lg:w-72`}>
              <Link to='/guides' onClick={closeMenu} className='mx-2 my-1 block rounded-lg px-4 py-3 text-sm font-medium text-blue-950 hover:bg-blue-50'>{t('Guides & useful information', 'गाइड और उपयोगी जानकारी')}</Link>
              <Link to='/admission-checklist' onClick={closeMenu} className='mx-2 my-1 block rounded-lg px-4 py-3 text-sm font-medium text-blue-950 hover:bg-blue-50'>{t('Admission checklist', 'प्रवेश चेकलिस्ट')}</Link>
          <Link to='/course-finder' onClick={closeMenu} className='mx-2 my-1 block rounded-lg px-4 py-3 text-sm font-medium text-blue-950 hover:bg-blue-50'>{t('Course & career finder', 'कोर्स और करियर खोजें')}</Link>
            </div>
          </div>
          <Link to='/learning' onClick={closeMenu} className={`${navClass('/learning')} shrink-0 whitespace-nowrap text-xs lg:text-sm`}>{t('EYEPEK Learning', 'EYEPEK लर्निंग')}</Link>
          <Link to='/contact' onClick={closeMenu} className={navClass('/contact')}>{t('Contact', 'संपर्क')}</Link>
          <Link to='/course-finder' onClick={closeMenu} className='group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ffbd45] to-[#f39a16] px-4 py-2.5 text-center text-[13px] font-extrabold text-[#102b4e] shadow-[0_7px_18px_rgba(243,154,22,0.22)] ring-1 ring-orange-300/60 transition hover:-translate-y-0.5 hover:shadow-[0_10px_22px_rgba(243,154,22,0.3)] lg:ml-1 lg:w-auto lg:whitespace-nowrap'><FaGraduationCap aria-hidden='true' className='h-4 w-4' />{t('Admission Help', 'एडमिशन सहायता')}<FaArrowRight aria-hidden='true' className='h-3 w-3 transition-transform group-hover:translate-x-0.5' /></Link>
          <div className='hidden shrink-0 lg:block [&_a]:h-11 [&_a]:gap-2 [&_a]:pr-3 [&_a_span:first-child]:text-[12px]'><InstallAppButton /></div>
          <div className='pt-2 lg:hidden [&_a]:w-full [&_a]:justify-center'><InstallAppButton /></div>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
