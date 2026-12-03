import { getDb } from '../_lib/db.js';
import { promisify } from 'node:util';
import { scrypt as scryptCallback, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';

const scrypt = promisify(scryptCallback);
const json = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return json(res,405,{error:'Method not allowed'}); }
  if (!process.env.JWT_SECRET) return json(res,503,{error:'Authentication is not configured'});
  if (!process.env.DATABASE_URL) return json(res,503,{error:'DATABASE_URL is not configured'});
  let connection;
  try {
    const { fullName, email, password, role = 'student', institutionName, profileDetails = {} } = req.body || {};
    const name = String(fullName || '').trim();
    const mail = String(email || '').trim().toLowerCase();
    if (name.length < 2 || name.length > 120) return json(res,400,{error:'Enter your full name'});
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(mail) || mail.length > 190) return json(res,400,{error:'Enter a valid email'});
    if (typeof password !== 'string' || password.length < 8 || password.length > 128) return json(res,400,{error:'Password must be 8–128 characters'});
    if (!['student','tutor','institution'].includes(role)) return json(res,400,{error:'Invalid account type'});
    if (role === 'institution' && String(institutionName || '').trim().length < 2) return json(res,400,{error:'Enter institution name'});
    if (!profileDetails || typeof profileDetails !== 'object' || Array.isArray(profileDetails) || JSON.stringify(profileDetails).length > 12000) return json(res,400,{error:'Invalid profile details'});

    const salt = randomBytes(16).toString('hex');
    const derived = await scrypt(password,salt,64);
    const passwordHash = salt + ':' + Buffer.from(derived).toString('hex');
    const status = role === 'student' ? 'active' : 'pending';

    // Keep the user and role-specific profile in one transaction so a partial
    // registration cannot leave an unusable account behind.
    connection = await getDb().getConnection();
    await connection.beginTransaction();
    const [result] = await connection.execute(
      'INSERT INTO learning_users(full_name,email,password_hash,role,status,profile_details) VALUES(?,?,?,?,?,?)',
      [name,mail,passwordHash,role,status,JSON.stringify(profileDetails)]
    );
    if (role === 'tutor') await connection.execute('INSERT INTO learning_tutor_profiles(user_id) VALUES(?)',[result.insertId]);
    if (role === 'institution') await connection.execute('INSERT INTO learning_institution_profiles(user_id,institution_name) VALUES(?,?)',[result.insertId,String(institutionName).trim()]);
    await connection.commit();

    const token = jwt.sign({sub:String(result.insertId),role},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'7d'});
    return json(res,201,{ok:true,token,user:{id:result.insertId,fullName:name,email:mail,role,status}});
  } catch (error) {
    if (connection) {
      try { await connection.rollback(); } catch (rollbackError) { console.error('Learning registration rollback failed:',rollbackError?.code || 'unknown'); }
    }
    console.error('Learning registration failed:',error?.code || 'unknown');
    if (error?.code === 'ER_DUP_ENTRY') return json(res,409,{error:'An account with this email already exists'});
    if (error?.code === 'ER_NO_SUCH_TABLE') return json(res,503,{error:'Database tables are not installed yet'});
    if (error?.code === 'ER_ACCESS_DENIED_ERROR') return json(res,503,{error:'Database access was rejected. Check the production DATABASE_URL.'});
    if (error?.code === 'ENOTFOUND' || error?.code === 'ECONNREFUSED' || error?.code === 'ETIMEDOUT') return json(res,503,{error:'Learning database is unreachable. Check the database host, network access and whether the database is active.'});
    if (error?.code === 'ER_BAD_DB_ERROR') return json(res,503,{error:'The database named in DATABASE_URL was not found. Check its database name.'});
    return json(res,500,{error:'Registration could not be completed'});
  } finally {
    connection?.release();
  }
}
