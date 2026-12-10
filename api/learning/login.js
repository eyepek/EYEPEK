import { getDb } from '../_lib/db.js';
import { promisify } from 'node:util';
import { scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import jwt from 'jsonwebtoken';

const scrypt = promisify(scryptCallback);
const json = (res,status,body) => res.status(status).json(body);

export default async function handler(req,res) {
  if (req.method !== 'POST') { res.setHeader('Allow','POST'); return json(res,405,{error:'Method not allowed'}); }
  if (req.method === 'POST' && req.body?.action === 'contact') {
    if (!process.env.DATABASE_URL) return json(res,503,{error:'Enquiry storage is not configured.'});
    const body = req.body || {};
    const name = String(body.name || '').trim().slice(0,120);
    const phone = String(body.phone || '').trim().slice(0,30);
    const service = String(body.service || '').trim().slice(0,160);
    const course = String(body.course || '').trim().slice(0,160);
    const message = String(body.message || '').trim().slice(0,4000);
    const allowedSources = new Set(['website-student-enquiry','website-institution-enquiry']);
    const source = allowedSources.has(String(body.source || '')) ? String(body.source) : 'website-contact';
    if (name.length < 2 || phone.length < 7) return json(res,400,{error:'Please provide a valid name and phone number.'});
    try {
      const [result] = await getDb().execute(
        'INSERT INTO website_enquiries (name, phone, service, course, message, source, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, phone, service || null, course || null, message || null, source, 'new']
      );
      return json(res,201,{ok:true,enquiryId:result.insertId});
    } catch (error) {
      console.error('Website enquiry save failed:',error?.code || 'unknown');
      if (error?.code === 'ER_NO_SUCH_TABLE') return json(res,503,{error:'Enquiry table is not installed. Run database/contact-enquiries.sql.'});
      if (error?.code === 'ER_ACCESS_DENIED_ERROR') return json(res,503,{error:'Database access was rejected. Check the production DATABASE_URL.'});
      return json(res,503,{error:'Enquiry storage is temporarily unavailable. Please use email or WhatsApp.'});
    }
  }
  if (!process.env.JWT_SECRET) return json(res,503,{error:'Admin sign-in is not configured: JWT_SECRET is missing in Vercel environment variables.'});
  if (!process.env.DATABASE_URL) return json(res,503,{error:'Admin sign-in is not connected: DATABASE_URL is missing in Vercel environment variables.'});
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = req.body?.password;
    const adminOnly = req.body?.adminOnly === true;
    if (!email || typeof password !== 'string') return json(res,400,{error:'Email and password are required'});
    const [rows] = await getDb().execute('SELECT id,full_name,email,password_hash,role,status FROM learning_users WHERE email=? LIMIT 1',[email]);
    if (!rows.length) return json(res,401,{error:'Invalid email or password'});
    const user = rows[0];
    const [salt,storedHex] = String(user.password_hash).split(':');
    if (!salt || !storedHex) return json(res,401,{error:'Invalid email or password'});
    const derived = Buffer.from(await scrypt(password,salt,64));
    const stored = Buffer.from(storedHex,'hex');
    if (stored.length !== derived.length || !timingSafeEqual(stored,derived)) return json(res,401,{error:'Invalid email or password'});
    if (user.status !== 'active') return json(res,403,{error:'Your account is awaiting approval or is suspended'});
    if (adminOnly && user.role !== 'admin') return json(res,403,{error:'Administrator access required'});
    if (!adminOnly && user.role === 'admin') return json(res,403,{error:'Use the private administrator sign-in page'});
    const token = jwt.sign({sub:String(user.id),role:user.role},process.env.JWT_SECRET,{algorithm:'HS256',expiresIn:'7d'});
    return json(res,200,{ok:true,token,user:{id:user.id,fullName:user.full_name,email:user.email,role:user.role,status:user.status}});
  } catch (error) {
    console.error('Learning login failed:',error?.code || 'unknown');
    if (error?.code === 'ER_NO_SUCH_TABLE') return json(res,503,{error:'Learning database tables are missing. Run database/learning-schema.sql in your MySQL database.'});
    if (error?.code === 'ER_ACCESS_DENIED_ERROR') return json(res,503,{error:'Database login was rejected. Check the DATABASE_URL username and password in Vercel.'});
    if (error?.code === 'ENOTFOUND' || error?.code === 'ECONNREFUSED' || error?.code === 'ETIMEDOUT') return json(res,503,{error:'Learning database is unreachable. Check the database host, network access and whether the database is active.'});
    if (error?.code === 'ER_BAD_DB_ERROR') return json(res,503,{error:'The database named in DATABASE_URL was not found. Check its database name.'});
    if (error?.message === 'DATABASE_URL is not configured') return json(res,503,{error:'DATABASE_URL is missing in Vercel environment variables.'});
    return json(res,500,{error:'Sign-in service encountered an unexpected server error. Please try again later.'});
  }
}
