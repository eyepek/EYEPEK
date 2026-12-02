import React from 'react'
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
import AIChatWidget from './components/AIChatWidget'
import QuickActions from './components/QuickActions'
import { useLocation } from 'react-router-dom'
import LearningPlatform from './pages/LearningPlatform'
import EnquiryDashboard from './pages/EnquiryDashboard'

const App = () => {
  const location = useLocation()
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
      <Route path='/services/:serviceSlug' element={<ServiceDetailPage/>}/>
      <Route path='/guides' element={<GuidePage/>}/>
      <Route path='/guides/:guideSlug' element={<GuidePage/>}/>
      <Route path='/admission-checklist' element={<AdmissionChecklist/>}/>
      <Route path='/course-finder' element={<CourseFinder/>}/>
      <Route path='/ai-headshot' element={<Navigate to='/' replace/>}/>
      <Route path='*' element={<main className='mx-auto flex min-h-[55vh] max-w-4xl flex-col items-center justify-center px-6 py-20 text-center'><p className='text-sm font-bold uppercase tracking-[0.18em] text-orange-600'>404 · EYEPEK</p><h1 className='mt-4 text-4xl font-extrabold text-blue-950'>Page not found</h1><p className='mt-3 max-w-lg text-slate-600'>The page you are looking for may have moved or the address may be incorrect.</p><div className='mt-7 flex flex-wrap justify-center gap-3'><Link to='/' className='rounded-xl bg-blue-950 px-6 py-3 font-bold text-white hover:bg-blue-800'>Go to homepage</Link><Link to='/contact' className='rounded-xl border border-slate-300 px-6 py-3 font-bold text-blue-950 hover:bg-slate-50'>Contact EYEPEK</Link></div></main>}/>
     </Routes>
     <Footer/>
     <AIChatWidget/>
     <QuickActions/>
    </div>}
    </LanguageProvider>
  )
}

export default App
