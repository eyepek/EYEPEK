import { getDb } from '../../_lib/db.js';
import { requireUser } from '../../_lib/auth.js';

const json=(res,status,body)=>res.status(status).json(body);

export default async function handler(req,res){
  const auth=requireUser(req,res);
  if(!auth)return;
  if(auth.role!=='institution')return json(res,403,{error:'Institution account required'});
  try{
    const db=getDb();
    const [rows]=await db.execute(
      `SELECT u.id,u.full_name AS fullName,u.email,u.status,
              p.institution_name AS institutionName,p.website,
              p.approval_status AS approvalStatus,p.created_at AS registeredAt
       FROM learning_users u
       JOIN learning_institution_profiles p ON p.user_id=u.id
       WHERE u.id=? AND u.role='institution' LIMIT 1`,
      [auth.id]
    );
    if(!rows.length)return json(res,404,{error:'Institution profile not found'});
    const profile=rows[0];
    if(req.method==='GET')return json(res,200,{ok:true,profile});
    if(req.method==='PUT'){
      if(profile.status!=='active'||profile.approvalStatus!=='approved')return json(res,403,{error:'Your institution account must be approved before profile changes'});
      const website=String(req.body?.website||'').trim();
      if(website.length>255)return json(res,400,{error:'Website URL is too long'});
      if(website&&!/^https:\/\//i.test(website))return json(res,400,{error:'Enter a valid website URL starting with https://'});
      await db.execute('UPDATE learning_institution_profiles SET website=? WHERE user_id=?',[website||null,auth.id]);
      return json(res,200,{ok:true,profile:{...profile,website:website||null}});
    }
    res.setHeader('Allow','GET, PUT');
    return json(res,405,{error:'Method not allowed'});
  }catch(error){
    console.error('Institution profile request failed:',error?.code||'unknown');
    if(error?.code==='ER_NO_SUCH_TABLE')return json(res,503,{error:'Learning database tables are not installed'});
    return json(res,500,{error:'Institution profile could not be loaded'});
  }
}
