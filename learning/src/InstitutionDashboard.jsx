import React, { useEffect, useState } from 'react';
import { Building2, Globe2, ShieldCheck, LogOut, Save, RefreshCw, Mail, MessageCircle, Phone, GraduationCap, BookOpen, Users, ArrowUpRight } from 'lucide-react';

const API='/api/learning/institution/profile';
const input={width:'100%',padding:'12px 13px',border:'1px solid #dce5f0',borderRadius:10,fontSize:13,color:'#17365d',background:'#fff'};

export default function InstitutionDashboard({user,token,onLogout}){
  const [profile,setProfile]=useState(null);
  const [website,setWebsite]=useState('');
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  async function load(){
    setLoading(true);setError('');
    try{
      const r=await fetch(API,{headers:{Authorization:'Bearer '+token}});
      const d=await r.json();if(!r.ok)throw Error(d.error||'Could not load institution profile');
      setProfile(d.profile);setWebsite(d.profile.website||'');
    }catch(e){setError(e.message||'Could not load profile');}
    finally{setLoading(false);}
  }
  useEffect(()=>{load();},[token]);
  async function save(e){
    e.preventDefault();setSaving(true);setError('');setNotice('');
    try{
      const r=await fetch(API,{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({website})});
      const d=await r.json();if(!r.ok)throw Error(d.error||'Could not save profile');
      setProfile(d.profile);setNotice('Institution website updated successfully.');
    }catch(e){setError(e.message||'Could not save changes');}
    finally{setSaving(false);}
  }
  const status=profile?.approvalStatus||'pending';
  const wa='https://wa.me/917004374250?text='+encodeURIComponent('Hello EYEPEK, we need LMS / institution onboarding support for '+(profile?.institutionName||'our institution')+'.');
  return <div className="learning-app" style={{minHeight:'100vh',background:'#f4f7fc'}}>
    <header style={{background:'#102e55',color:'#fff',padding:'18px clamp(18px,5vw,60px)',display:'flex',justifyContent:'space-between',alignItems:'center',gap:14,flexWrap:'wrap'}}>
      <a href="/learning" style={{display:'flex',alignItems:'center',gap:12,color:'#fff',textDecoration:'none'}}><span style={{width:42,height:42,borderRadius:12,background:'#fff',color:'#1769d2',display:'grid',placeItems:'center',fontWeight:900,fontSize:20}}>E<span style={{color:'#f28b35'}}>+</span></span><span><b style={{letterSpacing:1.5}}>EYEPEK</b><small style={{display:'block',fontSize:9,letterSpacing:2,color:'#bfd2eb'}}>INSTITUTION PORTAL</small></span></a>
      <div style={{display:'flex',alignItems:'center',gap:12}}><span style={{fontSize:12,color:'#d5e4f5'}}>{user?.fullName}</span><button onClick={onLogout} style={{display:'flex',alignItems:'center',gap:7,border:'1px solid #527197',borderRadius:9,padding:'9px 12px',background:'transparent',color:'#fff',fontSize:12}}><LogOut size={14}/> Sign out</button></div>
    </header>
    <main style={{maxWidth:1180,margin:'0 auto',padding:'34px 20px 60px'}}>
      <div style={{marginBottom:24}}><span style={{fontSize:10,fontWeight:800,letterSpacing:2,color:'#e27b2e'}}>INSTITUTION WORKSPACE</span><h1 style={{fontFamily:'Manrope',fontSize:'clamp(26px,4vw,36px)',fontWeight:800,color:'#12345d',margin:'7px 0'}}>Welcome, {profile?.institutionName||user?.fullName}.</h1><p style={{color:'#71839b',fontSize:14,margin:0}}>Manage your institution profile and connect with EYEPEK Learning support.</p></div>
      {error&&<p role="alert" style={{background:'#fff1f0',color:'#b42318',padding:13,borderRadius:10,fontSize:13}}>{error}</p>}
      {notice&&<p role="status" style={{background:'#edfbf3',color:'#176b48',padding:13,borderRadius:10,fontSize:13}}>{notice}</p>}
      {loading?<p style={{color:'#71839b'}}>Loading your institution workspace…</p>:<>
        <section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14,marginBottom:22}}>
          {[{icon:Building2,label:'Institution',value:profile?.institutionName||'—'},{icon:ShieldCheck,label:'Account status',value:status.charAt(0).toUpperCase()+status.slice(1)},{icon:GraduationCap,label:'Portal access',value:'Institution account'}].map(x=><article key={x.label} style={{background:'#fff',border:'1px solid #e5ebf3',borderRadius:16,padding:20,boxShadow:'0 8px 28px #17365d08'}}><x.icon size={20} color="#1769d2"/><p style={{fontSize:11,color:'#8190a5',fontWeight:700,margin:'12px 0 5px'}}>{x.label}</p><b style={{fontSize:18,color:'#17365d'}}>{x.value}</b></article>)}
        </section>
        <section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,340px),1fr))',gap:18}}>
          <article style={{background:'#fff',border:'1px solid #e5ebf3',borderRadius:16,padding:24}}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}><Globe2 color="#1769d2"/><div><h2 style={{fontSize:18,fontWeight:800,color:'#17365d',margin:0}}>Institution profile</h2><p style={{fontSize:12,color:'#8190a5',margin:'4px 0 0'}}>Keep your official contact information current.</p></div></div>
            <div style={{marginBottom:15}}><label style={{fontSize:11,fontWeight:700,color:'#536780'}}>Institution name</label><p style={{fontSize:14,fontWeight:700,color:'#17365d',margin:'6px 0'}}>{profile?.institutionName||'Not available'}</p></div>
            <div style={{marginBottom:15}}><label style={{fontSize:11,fontWeight:700,color:'#536780'}}>Registered email</label><p style={{fontSize:14,color:'#17365d',margin:'6px 0'}}>{user?.email}</p></div>
            <form onSubmit={save}><label style={{fontSize:11,fontWeight:700,color:'#536780'}}>Official website</label><input type="url" maxLength={255} value={website} onChange={e=>setWebsite(e.target.value)} placeholder="https://www.yourinstitution.edu" style={{...input,marginTop:7}}/><button disabled={saving} style={{marginTop:14,display:'inline-flex',alignItems:'center',gap:8,background:'#1769d2',color:'#fff',border:0,borderRadius:10,padding:'11px 16px',fontWeight:700,fontSize:12,opacity:saving?.65:1}}><Save size={15}/>{saving?'Saving…':'Save changes'}</button></form>
          </article>
          <article style={{background:'#fff',border:'1px solid #e5ebf3',borderRadius:16,padding:24}}>
            <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:14}}><BookOpen color="#e27b2e"/><div><h2 style={{fontSize:18,fontWeight:800,color:'#17365d',margin:0}}>Institution LMS support</h2><p style={{fontSize:12,color:'#8190a5',margin:'4px 0 0'}}>Talk to EYEPEK about setting up your learning workspace.</p></div></div>
            <div style={{display:'grid',gap:12}}>{[['Multi-class and batch management','Organise classes, batches and academic schedules.'],['Student and tutor onboarding','Plan student, faculty and tutor access.'],['Assignments and progress','Discuss assignments, attendance and learning reports.'],['Online and offline learning','Plan classroom sessions and online teaching workflows.']].map(([title,desc])=><div key={title} style={{display:'flex',gap:10}}><Users size={17} color="#1769d2" style={{flexShrink:0,marginTop:2}}/><div><b style={{fontSize:13,color:'#17365d'}}>{title}</b><p style={{fontSize:12,color:'#71839b',margin:'3px 0 0',lineHeight:1.5}}>{desc}</p></div></div>)}</div>
            <a href={wa} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:8,marginTop:20,padding:'11px 15px',background:'#e9f8ef',color:'#147447',borderRadius:10,textDecoration:'none',fontWeight:800,fontSize:12}}><MessageCircle size={15}/> Contact EYEPEK on WhatsApp <ArrowUpRight size={14}/></a>
            <div style={{marginTop:16,display:'flex',gap:8,alignItems:'center',fontSize:12,color:'#71839b'}}><Mail size={14}/> info.eyepek@gmail.com <span>·</span><Phone size={13}/> +91 70043 74250</div>
          </article>
        </section>
        {status!=='active'&&<p style={{marginTop:18,padding:14,background:'#fff8e9',border:'1px solid #f5dfb0',borderRadius:12,color:'#8a5a12',fontSize:12}}>Your institution account is awaiting EYEPEK administrator approval. Portal features will be enabled after approval.</p>}
      </>}
      <p style={{marginTop:26,fontSize:11,color:'#93a0b1'}}>EYEPEK Learning · Institution workspace</p>
    </main>
  </div>;
}
