import { getDb } from '../../_lib/db.js';
import { requireUser } from '../../_lib/auth.js';

const send=(res,status,body)=>res.status(status).json(body);
export default async function handler(req,res){
  try {
    const auth=requireUser(req,res); if(!auth) return;
    const db=getDb();
    const [users]=await db.execute('SELECT id,full_name AS fullName,email,role,status FROM learning_users WHERE id=? LIMIT 1',[auth.id]);
    const me=users[0]; if(!me || me.status!=='active') return send(res,403,{error:'Active account required'});
    if(req.method==='GET'){
      if(me.role==='student'){
        const [tutors]=await db.execute(`SELECT u.id,u.full_name AS fullName,tp.headline,tp.hourly_rate_paise AS hourlyRatePaise
          FROM learning_users u JOIN learning_tutor_profiles tp ON tp.user_id=u.id
          WHERE u.role='tutor' AND u.status='active' AND tp.approval_status='approved' ORDER BY u.full_name`);
        const [requests]=await db.execute(`SELECT r.id,r.subject,r.message,r.preferred_start AS preferredStart,r.duration_minutes AS durationMinutes,r.status,r.classroom_url AS classroomUrl,r.created_at AS createdAt,t.full_name AS tutorName
          FROM learning_session_requests r LEFT JOIN learning_users t ON t.id=r.tutor_id WHERE r.student_id=? ORDER BY r.created_at DESC`,[me.id]);
        return send(res,200,{tutors,requests});
      }
      if(me.role==='tutor'){
        const [requests]=await db.execute(`SELECT r.id,r.subject,r.message,r.preferred_start AS preferredStart,r.duration_minutes AS durationMinutes,r.status,r.classroom_url AS classroomUrl,s.full_name AS studentName,s.email AS studentEmail
          FROM learning_session_requests r JOIN learning_users s ON s.id=r.student_id WHERE r.tutor_id=? ORDER BY r.preferred_start ASC`,[me.id]);
        return send(res,200,{requests});
      }
      if(me.role==='admin'){
        const [requests]=await db.execute(`SELECT r.id,r.subject,r.message,r.preferred_start AS preferredStart,r.duration_minutes AS durationMinutes,r.status,r.classroom_url AS classroomUrl,r.admin_note AS adminNote,s.full_name AS studentName,s.email AS studentEmail,t.full_name AS tutorName
          FROM learning_session_requests r JOIN learning_users s ON s.id=r.student_id LEFT JOIN learning_users t ON t.id=r.tutor_id ORDER BY r.created_at DESC`);
        const [tutors]=await db.execute(`SELECT u.id,u.full_name AS fullName FROM learning_users u JOIN learning_tutor_profiles p ON p.user_id=u.id WHERE u.role='tutor' AND u.status='active' AND p.approval_status='approved' ORDER BY u.full_name`);
        return send(res,200,{requests,tutors});
      }
      return send(res,403,{error:'This account cannot view session requests'});
    }
    if(req.method==='POST' && me.role==='student'){
      const subject=String(req.body?.subject||'').trim(), message=String(req.body?.message||'').trim();
      const tutorId=req.body?.tutorId?Number(req.body.tutorId):null;
      const start=String(req.body?.preferredStart||'');
      const duration=Number(req.body?.durationMinutes||60);
      if(subject.length<2||subject.length>160||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(start)||!Number.isInteger(duration)||duration<15||duration>240) return send(res,400,{error:'Enter a subject, valid date/time and duration (15–240 minutes)'});
      if(tutorId){const [t]=await db.execute(`SELECT u.id FROM learning_users u JOIN learning_tutor_profiles p ON p.user_id=u.id WHERE u.id=? AND u.role='tutor' AND u.status='active' AND p.approval_status='approved'`,[tutorId]);if(!t.length)return send(res,400,{error:'Selected tutor is not available'});}
      await db.execute('INSERT INTO learning_session_requests(student_id,tutor_id,subject,message,preferred_start,duration_minutes,status) VALUES(?,?,?,?,?,?,?)',[me.id,tutorId,subject,message||null,start.replace('T',' ')+':00',duration,'requested']);
      return send(res,201,{ok:true,message:'Session request sent to EYEPEK Admin'});
    }
    if(req.method==='PATCH' && me.role==='admin'){
      const id=Number(req.body?.id), action=String(req.body?.action||'');
      if(!Number.isSafeInteger(id)||id<1)return send(res,400,{error:'Valid request ID required'});
      if(action==='assign'){
        const tutorId=Number(req.body?.tutorId), url=String(req.body?.classroomUrl||'').trim();
        if(!Number.isSafeInteger(tutorId)||tutorId<1||!/^https:\/\//i.test(url))return send(res,400,{error:'Choose an approved tutor and provide an HTTPS meeting link'});
        const [t]=await db.execute(`SELECT u.id FROM learning_users u JOIN learning_tutor_profiles p ON p.user_id=u.id WHERE u.id=? AND u.role='tutor' AND u.status='active' AND p.approval_status='approved'`,[tutorId]);
        if(!t.length)return send(res,400,{error:'Tutor must be approved and active'});
        const [result]=await db.execute("UPDATE learning_session_requests SET tutor_id=?,classroom_url=?,status='scheduled' WHERE id=? AND status IN ('requested','assigned','scheduled')",[tutorId,url,id]);
        if(!result.affectedRows)return send(res,404,{error:'Request not found or already closed'});
        return send(res,200,{ok:true});
      }
      if(action==='reject'){await db.execute("UPDATE learning_session_requests SET status='rejected' WHERE id=? AND status='requested'",[id]);return send(res,200,{ok:true});}
      return send(res,400,{error:'Unknown admin action'});
    }
    if(req.method==='PATCH' && me.role==='tutor'){
      const id=Number(req.body?.id), status=String(req.body?.status||'');
      if(!Number.isSafeInteger(id)||!['live','completed'].includes(status))return send(res,400,{error:'Invalid session update'});
      const [result]=await db.execute('UPDATE learning_session_requests SET status=? WHERE id=? AND tutor_id=? AND status IN (\'scheduled\',\'live\')',[status,id,me.id]);
      if(!result.affectedRows)return send(res,404,{error:'Assigned session not found'});
      return send(res,200,{ok:true});
    }
    return send(res,405,{error:'Method not allowed'});
  } catch(e){console.error('learning session requests:',e);return send(res,500,{error:'Could not process session request'});}
}
