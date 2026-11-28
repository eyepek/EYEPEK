import { getDb } from './_lib/db.js';

const json = (res, status, body) => res.status(status).json(body);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { error: 'Method not allowed' });
  }
  if (!process.env.DATABASE_URL) {
    return json(res, 503, { error: 'Enquiry storage is not configured. DATABASE_URL is missing.' });
  }
  const body = req.body || {};
  const name = String(body.name || '').trim().slice(0, 120);
  const phone = String(body.phone || '').trim().slice(0, 30);
  const service = String(body.service || '').trim().slice(0, 160);
  const course = String(body.course || '').trim().slice(0, 160);
  const message = String(body.message || '').trim().slice(0, 4000);
  const source = String(body.source || 'website').trim().slice(0, 60);
  if (name.length < 2 || phone.length < 7) {
    return json(res, 400, { error: 'Please provide a valid name and phone number.' });
  }
  try {
    const [result] = await getDb().execute(
      'INSERT INTO website_enquiries (name, phone, service, course, message, source, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone, service || null, course || null, message || null, source, 'new']
    );
    return json(res, 201, { ok: true, enquiryId: result.insertId });
  } catch (error) {
    console.error('Website enquiry save failed:', error?.code || 'unknown');
    if (error?.code === 'ER_NO_SUCH_TABLE') {
      return json(res, 503, { error: 'Enquiry database table is not installed. Run database/contact-enquiries.sql.' });
    }
    if (error?.code === 'ER_ACCESS_DENIED_ERROR') {
      return json(res, 503, { error: 'Database access was rejected. Check DATABASE_URL in Vercel.' });
    }
    return json(res, 503, { error: 'Enquiry storage is temporarily unavailable. Please use email or WhatsApp.' });
  }
}
