import React, { useEffect } from 'react'
import NavBar from './components/NavBar'
import { Link, Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Footer from './components/Footer'
import ContactUs from './pages/ContactUs'
import Profile from './pages/Profile'
import About from './pages/About'
import ServiceDetailPage from './pages/ServiceDetailPage'
import GuidePage from './pages/GuidePage'
import AdmissionChecklist from './pages/AdmissionChecklist'
import CourseFinder from './pages/CourseFinder'
import { LanguageProvider } from './LanguageContext'
import QuickActions from './components/QuickActions'
import { useLocation } from 'react-router-dom'
import LearningPlatform from './pages/LearningPlatform'
import EnquiryDashboard from './pages/EnquiryDashboard'

const App = () => {
  const location = useLocation()

  useEffect(() => {
    const path = (location.pathname.endsWith('/') && location.pathname !== '/') ? location.pathname.slice(0, -1) : location.pathname
    const serviceNames = {
      education: ['Course & Admission Guidance | EYEPEK', 'Get course selection, BBA, BCA, MBA, MCA and nursing admission guidance, eligibility information and document checklists.'],
      'aicte-documentation': ['AICTE Documentation Support | EYEPEK', 'Independent guidance on applicable AICTE paperwork, institutional records and compliance documentation.'],
      'college-affiliation': ['College Affiliation Support | EYEPEK', 'Guidance on college affiliation steps, university coordination and institutional documentation.'],
      'business-support': ['College Affiliation & AICTE Documentation Support | EYEPEK', 'Get process guidance for college affiliation, applicable AICTE documentation, institutional compliance and renewal records.'],
      'online-tutoring': ['Online Tutoring & Learning Support | EYEPEK', 'Explore online and offline tutoring enquiries, subject-wise learning support and tutor registration with EYEPEK.'],
      'it-support': ['Computer, Laptop & IT Support Services | EYEPEK', 'Practical computer, laptop, software, printer, Wi-Fi, networking, CCTV and remote IT support.'],
      'data-providing-services': ['College, University, Admission & Business Data Services | EYEPEK', 'College and university data, course and admission information, company and business data, and market research from publicly available or authorised sources.'],
      'home-services': ['Home Maintenance Services | EYEPEK', 'Enquire about home maintenance, electrical, plumbing, installation and CCTV support services.'],
    }
    const pages = {
      '/': ['Admissions, AICTE & College Affiliation | EYEPEK', 'Independent guidance for student admissions, AICTE-related documentation and college affiliation. Contact EYEPEK for practical support.'],
      '/about': ['About EYEPEK | Education & Institution Support', 'Learn about EYEPEK’s independent guidance for admissions, AICTE-related documentation and college affiliation processes.'],
      '/contact': ['Contact EYEPEK | Service Enquiries', 'Contact EYEPEK for student admission guidance, AICTE-related documentation and college affiliation support.'],
      '/guides': ['Admission & Affiliation Guides | EYEPEK', 'Practical guides for admissions, AICTE-related paperwork, college affiliation and institutional compliance.'],
    }
    let page = pages[path]
    if (path.startsWith('/services/')) page = serviceNames[path.split('/')[2]] || null
    if (!page) return
    const [title, description] = page
    document.title = title
    const setMeta = (selector, attribute, value, create) => {
      let element = document.head.querySelector(selector)
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(create[0], create[1])
        document.head.appendChild(element)
      }
      element.setAttribute(attribute, value)
    }
    setMeta('meta[name="description"]', 'content', description, ['name', 'description'])
    setMeta('meta[property="og:title"]', 'content', title, ['property', 'og:title'])
    setMeta('meta[property="og:description"]', 'content', description, ['property', 'og:description'])
    setMeta('meta[property="og:url"]', 'content', 'https://www.eyepek.com' + path, ['property', 'og:url'])
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image', ['name', 'twitter:card'])
    setMeta('meta[name="twitter:title"]', 'content', title, ['name', 'twitter:title'])
    setMeta('meta[name="twitter:description"]', 'content', description, ['name', 'twitter:description'])
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = 'https://www.eyepek.com' + path
  }, [location.pathname])

  // Send the initial page_view once. GA4 Enhanced Measurement tracks
  // subsequent SPA history changes because browser-history tracking is enabled.
  useEffect(() => {
    window.gtag?.('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.search + window.location.hash,
    })
  }, [])

  // Track high-intent contact actions without collecting personal information.
  useEffect(() => {
    const handleContactClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      const pagePath = window.location.pathname + window.location.search;
      const commonParams = {
        page_path: pagePath,
        link_text: (anchor.textContent || '').trim().slice(0, 100),
      };

      if (href.startsWith('tel:')) {
        window.gtag?.('event', 'contact_phone_click', commonParams);
        return;
      }
      if (href.startsWith('mailto:')) {
        window.gtag?.('event', 'contact_email_click', commonParams);
        return;
      }
      if (href.includes('wa.me/') || href.includes('api.whatsapp.com/')) {
        window.gtag?.('event', 'contact_whatsapp_click', commonParams);
        return;
      }

      try {
        const destination = new URL(href, window.location.origin);
        if (destination.pathname === '/contact') {
          window.gtag?.('event', 'contact_cta_click', {
            ...commonParams,
            service: destination.searchParams.get('service') || '',
            course: destination.searchParams.get('course') || '',
          });
        }
      } catch {
        // Ignore non-standard link destinations.
      }
    };

    document.addEventListener('click', handleContactClick, true);
    return () => document.removeEventListener('click', handleContactClick, true);
  }, []);

  return (
    <LanguageProvider>
    {location.pathname.startsWith('/learning') ? <LearningPlatform /> : <div>
     <NavBar/>
     <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/contact' element={<ContactUs/>}/>
      <Route path='/admin/enquiries' element={<EnquiryDashboard/>}/>
      <Route path='/profile' element={<Profile/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/services/database-services' element={<Navigate to='/services/data-providing-services' replace/>}/>
      <Route path='/services/aicte-documentation' element={<AICTESupport/>}/>
      <Route path='/services/:serviceSlug' element={<ServiceDetailPage/>}/>
      <Route path='/guides' element={<GuidePage/>}/>
      <Route path='/guides/:guideSlug' element={<GuidePage/>}/>
      <Route path='/admission-checklist' element={<AdmissionChecklist/>}/>
      <Route path='/course-finder' element={<CourseFinder/>}/>
      <Route path='/ai-headshot' element={<Navigate to='/' replace/>}/>
      <Route path='*' element={<main className='mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center'><p className='text-sm font-bold uppercase tracking-[0.18em] text-orange-600'>404 · EYEPEK</p><h1 className='mt-4 text-4xl font-extrabold text-blue-950'>Page not found</h1><p className='mt-3 max-w-lg text-slate-600'>The page you are looking for may have moved or the address may be incorrect.</p><div className='mt-7 flex flex-wrap justify-center gap-3'><Link to='/' className='rounded-xl bg-blue-950 px-6 py-3 font-bold text-white hover:bg-blue-800'>Go to homepage</Link><Link to='/contact' className='rounded-xl border border-slate-300 px-6 py-3 font-bold text-blue-950 hover:bg-slate-50'>Contact EYEPEK</Link></div></main>}/>
     </Routes>
     <Footer/>
     <QuickActions/>
    </div>}
    </LanguageProvider>
  )
}

export default App
