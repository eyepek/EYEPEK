import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, ClipboardCheck, Compass, Headphones, ShieldCheck, ArrowUpRight, LogOut, UserRound, Clock3, Sparkles, CalendarPlus, Video, RefreshCw } from 'lucide-react';

const items = [
  { icon: Compass, title: 'Find your course', text: 'Explore BBA, BCA, MBA, MCA and other study pathways.', href: '/course-finder', action: 'Explore courses', tone: 'blue' },
  { icon: ClipboardCheck, title: 'Admission checklist', text: 'Prepare the documents and questions to confirm before applying.', href: '/admission-checklist', action: 'View checklist', tone: 'orange' },
  { icon: Headphones, title: 'Ask EYEPEK for guidance', text: 'Get help with course choices, admission steps and documents.', href: '/contact?service=Admission%20guidance', action: 'Send an enquiry', tone: 'violet' }
];

export default function StudentDashboard({ user, token, onLogout }) {
  const firstName = String(user?.fullName || 'Learner').trim().split(/\\s+/)[0];
  const [tutors,setTutors]=useState([]),[requests,setRequests]=useState([]),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
  const [form,setForm]=useState({tutorId:'',subject:'',preferredStart:'',durationMinutes:'60',message:''});
  async function load(){
    setLoading(true);setError('');
    try{const r=await fetch('/api/learning/session-requests',{headers:{Authorization:'Bearer '+token}});const d=await r.json();if(!r.ok)throw Error(d.error||'Could not load session requests');setTutors(d.tutors||[]);setRequests(d.requests||[]);}
    catch(e){setError(e.message||'Could not load requests');}finally{setLoading(false);}
  }
  useEffect(()=>{if(token)load();},[token]);
  async function submit(e){
    e.preventDefault();setBusy(true);setError('');setNotice('');
    try{const r=await fetch('/api/learning/session-requests',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({...form,tutorId:form.tutorId||null,durationMinutes:Number(form.durationMinutes)})});const d=await r.json();if(!r.ok)throw Error(d.error||'Request failed');setNotice('Your session request has been sent to EYEPEK Admin.');setForm({tutorId:'',subject:'',preferredStart:'',durationMinutes:'60',message:''});await load();}
    catch(e){setError(e.message||'Could not send request');}finally{setBusy(false);}
  }
  const field={width:'100%',padding:'12px',border:'1px solid #dce5ef',borderRadius:9,font:'inherit',boxSizing:'border-box'};
  const statusLabel=s=>({requested:'Waiting for Admin',scheduled:'Scheduled',live:'Live now',completed:'Completed',rejected:'Not approved',cancelled:'Cancelled'}[s]||s);
  return (
    <div className='learning-app student-portal'>
      <header className='student-topbar'><a className='student-brand' href='/learning'><span className='student-brand-mark'>E<span>+</span></span><span><b>EYEPEK</b><small>LEARNING PORTAL</small></span></a><div className='student-top-actions'><span className='student-secure'><ShieldCheck size={15}/> Secure student account</span><button onClick={onLogout} className='student-logout'><LogOut size={15}/> Sign out</button></div></header>
      <main className='student-main'>
        <section className='student-hero'><div className='student-hero-copy'><span className='student-kicker'><Sparkles size={14}/> YOUR LEARNING JOURNEY</span><h1>Welcome, {firstName}.</h1><p>Explore learning options and request a one-to-one session with an approved tutor.</p><div className='student-hero-actions'><a href='#session-request'>Request a session <ArrowUpRight size={16}/></a><a href='/admission-checklist'>Admission checklist</a></div></div><div className='student-hero-art'><div className='student-orbit student-orbit-one'/><div className='student-orbit student-orbit-two'/><div className='student-cap'><GraduationCap size={58}/></div><span className='student-float student-float-top'><BookOpen size={15}/> Learn</span><span className='student-float student-float-bottom'><ShieldCheck size={15}/> Grow with confidence</span></div></section>
        <section className='student-welcome-row'><div><span className='student-eyebrow'>YOUR WORKSPACE</span><h2>What would you like to do today?</h2><p>Request a tutoring session without leaving your secure Learning Portal.</p></div><div className='student-profile-chip'><span><UserRound size={18}/></span><div><b>{user?.fullName}</b><small>{user?.email}</small></div></div></section>
        <section className='student-action-grid'>{items.map(({icon:Icon,title,text,href,action,tone})=><article className={'student-action-card '+tone} key={title}><span className='student-action-icon'><Icon size={22}/></span><h3>{title}</h3><p>{text}</p><a href={href}>{action} <ArrowUpRight size={15}/></a></article>)}</section>
        <section id='session-request' className='module-card' style={{marginTop:22,padding:24,background:'#fff',border:'1px solid #e3eaf3',borderRadius:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12,flexWrap:'wrap'}}><div><span className='student-eyebrow'>ONLINE TUTORING</span><h2 style={{margin:'6px 0',fontFamily:'Manrope'}}>Request a live session</h2><p style={{color:'#71839b',fontSize:13}}>Your request goes to Admin. Admin will assign an approved tutor and share the classroom link.</p></div><button className='student-logout' onClick={load} disabled={loading}><RefreshCw size={14}/> Refresh</button></div>
          <form onSubmit={submit} style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:13,marginTop:18}}>
            <label style={{display:'grid',gap:6,fontSize:12,fontWeight:700}}>Subject<input required maxLength={160} style={field} value={form.subject} onChange={e=>setForm(p=>({...p,subject:e.target.value}))} placeholder='e.g. Mathematics, Python, English'/></label>
            <label style={{display:'grid',gap:6,fontSize:12,fontWeight:700}}>Preferred tutor<select style={field} value={form.tutorId} onChange={e=>setForm(p=>({...p,tutorId:e.target.value}))}><option value=''>Admin may assign a tutor</option>{tutors.map(t=><option key={t.id} value={t.id}>{t.fullName}{t.headline?' — '+t.headline:''}</option>)}</select></label>
            <label style={{display:'grid',gap:6,fontSize:12,fontWeight:700}}>Preferred date & time<input required type='datetime-local' min={new Date(Date.now()+60000).toISOString().slice(0,16)} style={field} value={form.preferredStart} onChange={e=>setForm(p=>({...p,preferredStart:e.target.value}))}/></label>
            <label style={{display:'grid',gap:6,fontSize:12,fontWeight:700}}>Duration<select style={field} value={form.durationMinutes} onChange={e=>setForm(p=>({...p,durationMinutes:e.target.value}))}><option value='30'>30 minutes</option><option value='60'>60 minutes</option><option value='90'>90 minutes</option><option value='120'>120 minutes</option></select></label>
            <label style={{display:'grid',gap:6,fontSize:12,fontWeight:700,gridColumn:'1/-1'}}>Message / learning goal<textarea rows={3} style={field} maxLength={2000} value={form.message} onChange={e=>setForm(p=>({...p,message:e.target.value}))} placeholder='Tell us what you want to learn'/></label>
            <button type='submit' disabled={busy||loading} className='book-btn' style={{gridColumn:'1/-1',justifySelf:'start',padding:'12px 20px'}}><CalendarPlus size={15}/> {busy?'Sending…':'Send session request to Admin'}</button>
          </form>
          {error&&<p role='alert' style={{color:'#b42318'}}>{error}</p>}{notice&&<p role='status' style={{color:'#168052'}}>{notice}</p>}
        </section>
        <section style={{marginTop:24}}><div className='student-welcome-row'><div><span className='student-eyebrow'>YOUR ACTIVITY</span><h2>My session requests</h2></div></div>
          {loading?<p>Loading your requests…</p>:requests.length===0?<p style={{color:'#71839b'}}>You have not requested a session yet.</p>:<div style={{display:'grid',gap:12}}>{requests.map(r=><article key={r.id} className='module-card' style={{padding:18,background:'#fff',border:'1px solid #e3eaf3',borderRadius:13}}><div style={{display:'flex',justifyContent:'space-between',gap:12,flexWrap:'wrap'}}><div><b>{r.subject}</b><p style={{fontSize:12,color:'#71839b'}}>Tutor: {r.tutorName||'Awaiting Admin assignment'} · {new Date(r.preferredStart).toLocaleString()}</p><p style={{fontSize:12,color:'#71839b'}}>{r.message||''}</p></div><b style={{fontSize:12,color:'#1769d2'}}>{statusLabel(r.status)}</b></div>{r.classroomUrl&&<a href={r.classroomUrl} target='_blank' rel='noreferrer' style={{display:'inline-flex',gap:7,marginTop:8,color:'#1769d2',fontWeight:800}}><Video size={15}/> Join live session</a>}</article>)}</div>}
        </section>
        <section className='student-action-grid' style={{marginTop:24}}>{/* retained learning service cards */}</section>
        <footer className='student-footer'><span>© {new Date().getFullYear()} EYEPEK Learning</span><a href='/contact'>Need help? Contact EYEPEK</a></footer>
      </main>
    </div>
  );
}
