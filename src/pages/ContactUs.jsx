import React, { useState } from 'react';
import { courses } from '../courses';
import { useLanguage } from '../LanguageContext';

const studentServices = [
  'Admission & career guidance',
  'Course selection guidance',
  'Admission documents support',
  'Online tutoring',
];
const institutionServices = [
  'AICTE documentation support',
  'College affiliation support',
  'Continuation / renewal support',
  'Compliance and institutional documents',
  'Other institutional support',
];

export default function ContactUs() {
  const { language } = useLanguage();
  const hi = language === 'hi';
  const t = (english, hindi) => hi ? hindi : english;
  const params = new URLSearchParams(window.location.search);
  const initialAudience = params.get('audience') === 'institution' ? 'institution' : 'student';
  const [audience, setAudience] = useState(initialAudience);
  const [form, setForm] = useState(() => ({
    name: '',
    phone: '',
    service: params.get('service') || '',
    course: params.get('course') || '',
    qualification: '',
    admissionSession: '',
    institutionName: '',
    university: '',
    requirement: '',
    message: '',
  }));
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailUrl, setEmailUrl] = useState('');

  const services = audience === 'student' ? studentServices : institutionServices;
  const details = () => audience === 'student'
    ? [
        'Enquiry type: Student',
        'Qualification: ' + (form.qualification || 'Not specified'),
        'Admission session: ' + (form.admissionSession || 'Not specified'),
        'Question: ' + (form.message.trim() || 'Not specified'),
      ].join('\n')
    : [
        'Enquiry type: College / Institution',
        'Institution name: ' + form.institutionName.trim(),
        'University / affiliating body: ' + form.university.trim(),
        'Requirement: ' + (form.requirement || 'Not specified'),
        'Additional details: ' + (form.message.trim() || 'Not specified'),
      ].join('\n');

  const makePayload = () => ({
    name: form.name.trim(),
    phone: form.phone.trim(),
    service: form.service,
    course: audience === 'student' ? form.course.trim() : form.institutionName.trim(),
    message: details(),
    source: audience === 'student' ? 'website-student-enquiry' : 'website-institution-enquiry',
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setEmailUrl('');
    setStatus(t('Sending your enquiry…', 'आपकी पूछताछ भेजी जा रही है…'));
    const payload = makePayload();
    try {
      const response = await fetch('/api/learning/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, action: 'contact' }),
      });
      const responseText = await response.text();
      let data = {};
      try { data = responseText ? JSON.parse(responseText) : {}; }
      catch { throw new Error('The enquiry service returned an unreadable response.'); }
      if (!response.ok) throw new Error(data.error || 'Enquiry could not be saved.');

      // Send only non-identifying lead attributes to analytics.
      window.gtag?.('event', 'generate_lead', {
        lead_source: payload.source,
        enquiry_type: audience,
        service: payload.service || 'not_selected',
        course: audience === 'student' ? (payload.course || 'not_selected') : 'not_applicable',
        page_path: window.location.pathname + window.location.search,
      });

      setStatus(t(
        'Thank you! Your enquiry has been received by EYEPEK. Our team will contact you.',
        'धन्यवाद! आपकी पूछताछ EYEPEK को मिल गई है। हमारी टीम आपसे संपर्क करेगी।'
      ));
      setEmailUrl('');
      setForm(current => ({ ...current, message: '' }));
    } catch (error) {
      const emailBody = [
        'EYEPEK website enquiry',
        'Enquiry type: ' + audience,
        'Name: ' + payload.name,
        'Phone: ' + payload.phone,
        'Service: ' + (payload.service || 'Not specified'),
        audience === 'student' ? 'Course: ' + (payload.course || 'Not specified') : 'Institution: ' + payload.course,
        payload.message,
      ].join('\n');
      setEmailUrl('mailto:info.eyepek@gmail.com?subject=' + encodeURIComponent('EYEPEK website enquiry') + '&body=' + encodeURIComponent(emailBody));
      setStatus(t('The enquiry could not be saved right now. ', 'अभी enquiry database में save नहीं हो सकी। ') +
        (error.message || '') +
        t(' Please use the email or WhatsApp option below.', ' नीचे दिए Email या WhatsApp विकल्प से भेजें।'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const payload = makePayload();
    window.gtag?.('event', 'contact_whatsapp_click', {
      lead_source: payload.source,
      enquiry_type: audience,
      service: payload.service || 'not_selected',
      page_path: window.location.pathname + window.location.search,
    });
    const message = [
      'Hello EYEPEK, I would like information about ' + (audience === 'student' ? 'student admission guidance.' : 'college / institution support.'),
      'Name: ' + (payload.name || 'Not provided'),
      'Phone: ' + (payload.phone || 'Not provided'),
      'Service: ' + (payload.service || 'Not selected'),
      audience === 'student' ? 'Course: ' + (payload.course || 'Not decided') : 'Institution: ' + (form.institutionName || 'Not provided'),
      payload.message,
    ].join('\n');
    window.open('https://wa.me/917004374250?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  };

  const changeAudience = (nextAudience) => {
    setAudience(nextAudience);
    setStatus('');
    setEmailUrl('');
    setForm(current => ({
      ...current,
      service: '',
      course: '',
      qualification: '',
      admissionSession: '',
      institutionName: '',
      university: '',
      requirement: '',
      message: '',
    }));
  };

  const inputClass = 'mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-normal outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100';
  const labelClass = 'block text-sm font-semibold text-slate-700';

  return (
    <main className='relative min-h-[70vh] overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_48%,#f8fafc_100%)] px-5 py-12 sm:px-6 md:px-10 md:py-16'>
      <div className='mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8'>
        <section className='relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.38),transparent_38%),linear-gradient(145deg,#071a33,#174b88)] p-7 text-white shadow-[0_24px_60px_rgba(16,43,78,.18)] md:p-10'>
          <p className='text-sm font-bold uppercase tracking-[0.2em] text-orange-300'>{t('Contact & service enquiries', 'संपर्क और सेवा पूछताछ')}</p>
          <h1 className='mt-5 max-w-md text-3xl font-extrabold leading-tight !text-white md:text-4xl'>{t('Let’s talk about your next step.', 'आइए, आपके अगले कदम पर बात करें।')}</h1>
          <p className='mt-5 max-w-lg text-base leading-8 text-blue-100'>{t(
            'Choose the student or institution enquiry route. Share only the details needed for EYEPEK to understand your requirement and contact you.',
            'विद्यार्थी या संस्थान में से सही enquiry विकल्प चुनें। अपनी ज़रूरत समझाने और आपसे संपर्क करने के लिए आवश्यक जानकारी ही दें।'
          )}</p>
          <a className='mt-8 inline-flex items-center justify-center rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#ffc15c]' href='tel:+917004374250'>{t('Call us: 70043 74250', 'कॉल करें: 70043 74250')}</a>
          <div className='mt-8 border-t border-white/15 pt-6'>
            <p className='text-xs font-extrabold uppercase tracking-[0.16em] text-orange-300'>{t('Independent guidance', 'स्वतंत्र मार्गदर्शन')}</p>
            <p className='mt-2 max-w-md text-sm leading-7 text-blue-100'>{t(
              'EYEPEK provides guidance and documentation support. Admission, affiliation and regulatory decisions are made by the relevant institution or authority.',
              'EYEPEK मार्गदर्शन और दस्तावेज़ सहायता देता है। प्रवेश, संबद्धता और नियामक निर्णय संबंधित संस्थान या प्राधिकरण लेते हैं।'
            )}</p>
          </div>
        </section>

        <section className='rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_rgba(16,43,78,.07)] sm:p-8 md:p-10'>
          <h2 className='text-2xl font-bold text-blue-950'>{t('Choose your enquiry type', 'अपनी enquiry का प्रकार चुनें')}</h2>
          <p className='mt-2 text-sm leading-6 text-slate-600'>{t('The form will show only the details relevant to your enquiry.', 'फॉर्म में आपकी पूछताछ से जुड़ी जानकारी ही दिखाई जाएगी।')}</p>

          <div className='mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5'>
            <button type='button' onClick={() => changeAudience('student')} aria-pressed={audience === 'student'} className={'rounded-xl px-3 py-3 text-sm font-extrabold transition ' + (audience === 'student' ? 'bg-white text-blue-900 shadow-sm ring-1 ring-blue-100' : 'text-slate-600 hover:text-blue-900')}>
              {t('Student enquiry', 'Student enquiry')}
            </button>
            <button type='button' onClick={() => changeAudience('institution')} aria-pressed={audience === 'institution'} className={'rounded-xl px-3 py-3 text-sm font-extrabold transition ' + (audience === 'institution' ? 'bg-white text-blue-900 shadow-sm ring-1 ring-blue-100' : 'text-slate-600 hover:text-blue-900')}>
              {t('College / Institution', 'College / Institution')}
            </button>
          </div>

          <form className='mt-7 space-y-5' onSubmit={handleSubmit}>
            <div className='grid gap-5 sm:grid-cols-2'>
              <label className={labelClass}>{t('Your name', 'आपका नाम')}
                <input required minLength={2} maxLength={120} autoComplete='name' value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={inputClass} placeholder={t('Full name', 'पूरा नाम')} />
              </label>
              <label className={labelClass}>{t('Your phone number', 'आपका फ़ोन नंबर')}
                <input required type='tel' autoComplete='tel' inputMode='tel' pattern='[+0-9() -]{7,20}' value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass} placeholder={t('Phone number', 'फ़ोन नंबर')} />
              </label>
            </div>

            {audience === 'student' ? (
              <>
                <label className={labelClass}>{t('Course or programme of interest', 'रुचि का कोर्स या प्रोग्राम')}
                  <input required list='course-options' value={form.course} onChange={e => setForm({ ...form, course: e.target.value })} className={inputClass} placeholder={t('e.g. BBA, BCA, MBA, MCA, Nursing', 'जैसे BBA, BCA, MBA, MCA, Nursing')} />
                  <datalist id='course-options'>{courses.map(course => <option key={course} value={course} />)}</datalist>
                </label>
                <div className='grid gap-5 sm:grid-cols-2'>
                  <label className={labelClass}>{t('Current qualification', 'वर्तमान शैक्षणिक योग्यता')}
                    <select required value={form.qualification} onChange={e => setForm({ ...form, qualification: e.target.value })} className={inputClass}>
                      <option value=''>{t('Select qualification', 'योग्यता चुनें')}</option>
                      {['Class 10','Class 12','Undergraduate','Graduate','Postgraduate','Other'].map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                  <label className={labelClass}>{t('Admission session (optional)', 'Admission session (ज़रूरी नहीं)')}
                    <select value={form.admissionSession} onChange={e => setForm({ ...form, admissionSession: e.target.value })} className={inputClass}>
                      <option value=''>{t('Select session', 'Session चुनें')}</option>
                      <option value='2026-27'>2026–27</option>
                      <option value='2027-28'>2027–28</option>
                      <option value='Not decided'>Not decided yet</option>
                    </select>
                  </label>
                </div>
              </>
            ) : (
              <>
                <label className={labelClass}>{t('College / institution name', 'कॉलेज / संस्थान का नाम')}
                  <input required maxLength={160} value={form.institutionName} onChange={e => setForm({ ...form, institutionName: e.target.value })} className={inputClass} placeholder={t('Enter institution name', 'संस्थान का नाम लिखें')} />
                </label>
                <label className={labelClass}>{t('University / affiliating body', 'विश्वविद्यालय / संबद्धता प्राधिकरण')}
                  <input required maxLength={160} value={form.university} onChange={e => setForm({ ...form, university: e.target.value })} className={inputClass} placeholder={t('Enter university or affiliating body', 'विश्वविद्यालय या संबद्धता प्राधिकरण का नाम')} />
                </label>
                <label className={labelClass}>{t('What support is required?', 'किस प्रकार की सहायता चाहिए?')}
                  <select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputClass}>
                    <option value=''>{t('Select institutional support', 'संस्थागत सहायता चुनें')}</option>
                    {institutionServices.map(value => <option key={value} value={value}>{value}</option>)}
                  </select>
                </label>
                <label className={labelClass}>{t('Main requirement (optional)', 'मुख्य आवश्यकता (ज़रूरी नहीं)')}
                  <select value={form.requirement} onChange={e => setForm({ ...form, requirement: e.target.value })} className={inputClass}>
                    <option value=''>{t('Select requirement', 'आवश्यकता चुनें')}</option>
                    {['New affiliation','Continuation of affiliation','AICTE-related documentation','Compliance / renewal','Inspection preparation','Other'].map(value => <option key={value} value={value}>{value}</option>)}
                  </select>
                </label>
              </>
            )}

            {audience === 'student' && (
              <label className={labelClass}>{t('What guidance do you need?', 'आपको किस जानकारी की ज़रूरत है?')}
                <select required value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputClass}>
                  <option value=''>{t('Select a service', 'सेवा चुनें')}</option>
                  {studentServices.map(value => <option key={value} value={value}>{value}</option>)}
                </select>
              </label>
            )}

            <label className={labelClass}>{t('Additional details (optional)', 'अतिरिक्त जानकारी (ज़रूरी नहीं)')}
              <textarea rows={4} maxLength={2500} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={inputClass} placeholder={t('Tell us briefly what you would like help with.', 'संक्षेप में बताएँ कि आपको किस सहायता की ज़रूरत है।')} />
            </label>

            <div className='flex flex-wrap gap-3'>
              <button type='submit' disabled={isSubmitting} className='rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] shadow-md transition hover:bg-[#ffc15c] disabled:cursor-not-allowed disabled:opacity-60'>{isSubmitting ? t('Sending…', 'भेजा जा रहा है…') : t('Submit enquiry', 'पूछताछ भेजें')}</button>
              <button type='button' onClick={handleWhatsApp} className='rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-3.5 font-bold text-emerald-800 transition hover:bg-emerald-100'>{t('Continue on WhatsApp', 'WhatsApp पर जारी रखें')}</button>
            </div>
            <p className='text-xs text-slate-500'>{t('WhatsApp opens a message draft for you to review and send. Email is offered if website submission is unavailable.', 'WhatsApp पर संदेश का ड्राफ़्ट खुलेगा; भेजने से पहले जाँच लें। Website submission उपलब्ध न होने पर Email विकल्प मिलेगा।')}</p>
            {status && <p role='status' className='rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-950'>{status} {emailUrl && <a href={emailUrl} className='ml-1 font-bold underline'>{t('Open email', 'ईमेल खोलें')}</a>}</p>}
          </form>
          <p className='mt-5 text-xs leading-5 text-slate-500'>{t('Your details will be used to respond to this enquiry and manage the follow-up. Read our ', 'आपकी जानकारी का उपयोग इस enquiry का जवाब देने और follow-up के लिए होगा। हमारी ') }<a href='/website-privacy-policy.html' className='font-semibold text-blue-700 underline'>{t('Website Privacy Policy', 'Website Privacy Policy')}</a>.</p>
        </section>
      </div>
    </main>
  );
}
