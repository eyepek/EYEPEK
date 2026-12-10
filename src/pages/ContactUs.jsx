import React, { useState } from 'react';
import { courses } from '../courses';
import { useLanguage } from '../LanguageContext';

export default function ContactUs() {
  const { language } = useLanguage();
  const hi = language === 'hi';
  const t = (english, hindi) => hi ? hindi : english;
  const [form, setForm] = useState(() => ({ name: '', phone: '', service: new URLSearchParams(window.location.search).get('service') || '', course: new URLSearchParams(window.location.search).get('course') || '', message: '' }));
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailUrl, setEmailUrl] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setEmailUrl('');
    setStatus(hi ? 'आपकी पूछताछ भेजी जा रही है…' : 'Sending your enquiry…');
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      service: form.service,
      course: form.course,
      message: form.message.trim(),
      source: 'website-contact'
    };
    try {
      const response = await fetch('/api/learning/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, action: 'contact' })
      });
      const responseText = await response.text();
      let data = {};
      try { data = responseText ? JSON.parse(responseText) : {}; } catch { throw new Error('The enquiry service returned an unreadable response.'); }
      if (!response.ok) throw new Error(data.error || 'Enquiry could not be saved.');

      // Count only enquiries successfully saved by the website API as leads.
      // Never send names, phone numbers or free-text messages to analytics.
      window.gtag?.('event', 'generate_lead', {
        lead_source: 'website_contact_form',
        service: payload.service || 'not_selected',
        course: payload.course || 'not_selected',
        page_path: window.location.pathname + window.location.search,
      });

      setStatus(hi
        ? 'धन्यवाद! आपकी पूछताछ EYEPEK को मिल गई है। हमारी टीम आपसे संपर्क करेगी।'
        : 'Thank you! Your enquiry has been received by EYEPEK. Our team will contact you.');
      setEmailUrl('');
      setForm(current => ({ ...current, message: '' }));
    } catch (error) {
      const enquiry = [
        'EYEPEK Support service enquiry',
        `Name: ${payload.name}`, `Phone: ${payload.phone}`,
        `Support needed: ${payload.service || 'Not specified'}`,
        `Course of interest: ${payload.course || 'Not specified'}`,
        `Message: ${payload.message || 'None'}`
      ].join('\n');
      const url = `mailto:info.eyepek@gmail.com?subject=${encodeURIComponent('EYEPEK Support service enquiry')}&body=${encodeURIComponent(enquiry)}`;
      setEmailUrl(url);
      setStatus(`${hi ? 'अभी enquiry database में save नहीं हो सकी।' : 'The enquiry could not be saved right now.'} ${error.message || ''} ${hi ? 'नीचे दिए Email या WhatsApp विकल्प से भेज सकते हैं।' : 'Please use the Email or WhatsApp option below.'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const message = [
      hi ? 'नमस्ते EYEPEK, मुझे जानकारी चाहिए।' : 'Hello EYEPEK, I would like some information.',
      `${hi ? 'नाम' : 'Name'}: ${form.name || (hi ? 'नहीं दिया' : 'Not provided')}`,
      `${hi ? 'फोन' : 'Phone'}: ${form.phone || (hi ? 'नहीं दिया' : 'Not provided')}`,
      `${hi ? 'सहायता का प्रकार' : 'Support needed'}: ${form.service || (hi ? 'निर्दिष्ट नहीं' : 'Not specified')}`, 
      `${hi ? 'कोर्स' : 'Course'}: ${form.course || (hi ? 'अभी तय नहीं' : 'Not decided yet')}`,
      `${hi ? 'सवाल' : 'Question'}: ${form.message || (hi ? 'कृपया कोर्स, पात्रता, फीस और दस्तावेज़ बताएँ।' : 'Please share course, eligibility, fee and document details.')}`,
    ].join('\n');
    window.gtag?.('event', 'contact_whatsapp_click', {
      lead_source: 'contact_page',
      service: form.service || 'not_selected',
      course: form.course || 'not_selected',
      page_path: window.location.pathname + window.location.search,
    });
    window.open(`https://wa.me/917004374250?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className='relative min-h-[70vh] overflow-hidden bg-[linear-gradient(180deg,#f5f9ff_0%,#ffffff_48%,#f8fafc_100%)] px-5 py-12 sm:px-6 md:px-10 md:py-16'>
      <div className='mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8'>
        <section className='relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,.38),transparent_38%),linear-gradient(145deg,#071a33,#174b88)] p-7 text-white shadow-[0_24px_60px_rgba(16,43,78,.18)] md:p-10'>
          <p className='text-sm font-bold uppercase tracking-[0.2em] text-orange-300'>{t("Contact & service enquiries","संपर्क और सेवा पूछताछ")}</p>
          <h1 className='mt-5 max-w-md text-3xl font-extrabold leading-tight !text-white md:text-4xl' style={{ color: '#ffffff' }}>{t("Let's talk about your next step.","आइए, आपके अगले कदम पर बात करें।")}</h1>
          <p className='mt-5 max-w-lg text-base leading-8 text-blue-100'>{t("Whether you need admission and career guidance, applicable AICTE documentation support, college affiliation guidance or another service, EYEPEK can help clarify the process and next steps.","चाहे आपको एडमिशन और करियर मार्गदर्शन, लागू AICTE दस्तावेज़ सहायता या कॉलेज संबद्धता प्रक्रिया की जानकारी चाहिए—EYEPEK अगले कदम समझने में मदद करेगा।")}</p>
          <a className='mt-8 inline-flex items-center justify-center rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-[#ffc15c]' href='tel:+917004374250'>{t("Call us: 70043 74250","कॉल करें: 70043 74250")}</a>
          <div className='mt-8 border-t border-white/15 pt-6'>
            <p className='text-xs font-extrabold uppercase tracking-[0.16em] text-orange-300'>{t("A helpful first conversation","एक उपयोगी पहली बातचीत")}</p>
            <p className='mt-2 max-w-md text-sm leading-7 text-blue-100'>{t("Tell us what you need. We will help clarify the available options and what you should confirm with the relevant institution or service provider.","हमें अपनी ज़रूरत बताएँ। हम उपलब्ध विकल्पों और संबंधित संस्थान या सेवा प्रदाता से पुष्टि की जाने वाली बातों को स्पष्ट करने में मदद करेंगे।")}</p>
          </div>
        </section>

        <section className='rounded-[1.75rem] border border-slate-200/80 bg-white p-6 shadow-[0_18px_50px_rgba(16,43,78,.07)] sm:p-8 md:p-10'>
          <h2 className='text-2xl font-bold text-blue-950'>{t("Send an enquiry","पूछताछ भेजें")}</h2>
          <p className='mt-2 text-slate-600'>{t("Choose a service, share your details and request a free initial consultation. Our team will contact you to discuss the next steps. You can also reach us directly on WhatsApp.","सेवा चुनें, अपनी जानकारी दें और निःशुल्क प्रारंभिक परामर्श का अनुरोध करें। हमारी टीम अगले कदम पर चर्चा के लिए आपसे संपर्क करेगी। आप WhatsApp पर भी बात कर सकते हैं।")}</p>
          <form className='mt-7 space-y-5' onSubmit={handleSubmit}>
            <div className='grid gap-5 sm:grid-cols-2'>
              <label className='block text-sm font-semibold text-slate-700'>{t("Your name","आपका नाम")}
                <input required autoComplete='name' value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className='mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100' placeholder={t("Full name","पूरा नाम")} />
              </label>
              <label className='block text-sm font-semibold text-slate-700'>{t("Your phone number","आपका फ़ोन नंबर")}
                <input required type='tel' autoComplete='tel' inputMode='tel' pattern='[+0-9() -]{7,20}' value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className='mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100' placeholder={t("Phone number","फ़ोन नंबर")} />
              </label>
            </div>
            <label className='block text-sm font-semibold text-slate-700'>{t("What do you need help with?","आपको किस तरह की सहायता चाहिए?")}
              <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className='mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100'><option value=''>{t('Select a service','सेवा चुनें')}</option><option value='Free initial consultation'>{t('Free initial consultation','निःशुल्क प्रारंभिक परामर्श')}</option><option value='Education and admission guidance'>{t('Admission & career guidance','एडमिशन और करियर मार्गदर्शन')}</option><option value='AICTE documentation support'>{t('AICTE documentation support','AICTE दस्तावेज़ सहायता')}</option><option value='College affiliation support'>{t('College affiliation support','कॉलेज संबद्धता सहायता')}</option><option value='Online tutoring'>{t('Online tutoring','ऑनलाइन ट्यूटरिंग')}</option><option value='College affiliation and documentation'>{t('College affiliation & documentation','कॉलेज संबद्धता और दस्तावेज़')}</option><option value='IT and computer support'>{t('IT & computer support','IT और कंप्यूटर सहायता')}</option><option value='Home services'>{t('Home services','घरेलू सेवाएँ')}</option><option value='Business and office support'>{t('Business and office support','व्यवसाय और ऑफिस सहायता')}</option><option value='Other'>{t('Other','अन्य')}</option></select>
              <datalist id='course-options'>
                {courses.map((course) => <option key={course} value={course} />)}
              </datalist>
            </label>
            <label className='block text-sm font-semibold text-slate-700'>{t("Course or subject (optional)","कोर्स या विषय (ज़रूरी नहीं)")}
              <input list='course-options' value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className='mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100' placeholder={t("e.g. BCA, BBA, Mathematics, Python","जैसे BCA, BBA, गणित, Python")} />
            </label>
            <label className='block text-sm font-semibold text-slate-700'>{t("Your question (optional)","आपका सवाल (ज़रूरी नहीं)")}
              <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className='mt-2 w-full rounded-md border border-slate-300 px-4 py-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100' placeholder={t("What would you like to know?","आप क्या जानना चाहते हैं?")} />
            </label>
            <div className='flex flex-wrap gap-3'>
              <button type='submit' disabled={isSubmitting} className='rounded-xl bg-[#f5a623] px-6 py-3.5 font-extrabold text-[#102b4e] shadow-md transition hover:bg-[#ffc15c] disabled:cursor-not-allowed disabled:opacity-60'>{isSubmitting ? t('Sending…','भेजा जा रहा है…') : t('Submit enquiry','पूछताछ भेजें')}</button>
              <button type='button' onClick={handleWhatsApp} className='rounded-xl border border-emerald-200 bg-emerald-50 px-6 py-3.5 font-bold text-emerald-800 transition hover:bg-emerald-100'>{t("Continue on WhatsApp","WhatsApp पर जारी रखें")}</button>
            </div>
            <p className='text-xs text-slate-500'>{t("WhatsApp opens a draft for you to review and send.","WhatsApp पर संदेश का ड्राफ़्ट खुलेगा; भेजने से पहले उसे जाँच लें।")}</p>
            {status && <p role='status' className='rounded-md bg-blue-50 p-4 text-sm leading-6 text-blue-950'>{status} {emailUrl && <a href={emailUrl} className='ml-1 font-bold underline'>{t('Open email','ईमेल खोलें')}</a>}</p>}
          </form>
          <p className='mt-5 text-xs leading-5 text-slate-500'>{t('Your details are used only to respond to this enquiry. If website submission is temporarily unavailable, use the email or WhatsApp option.','आपकी जानकारी का उपयोग केवल इस पूछताछ का जवाब देने के लिए किया जाएगा। वेबसाइट से भेजने में समस्या हो तो Email या WhatsApp विकल्प चुनें।')}</p>
        </section>
      </div>
    </main>
  );
}
