import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaFileAlt, FaUniversity, FaClipboardCheck, FaBuilding, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../LanguageContext';

const AICTESupport = () => {
  const { language } = useLanguage();
  const hi = language === 'hi';
  const t = (en, hindi) => hi ? hindi : en;

  useEffect(() => {
    document.title = hi
      ? 'AICTE दस्तावेज़ और संस्थागत सहायता | EYEPEK'
      : 'AICTE Documentation & Institutional Support | EYEPEK';
    const description = t(
      'Independent AICTE process guidance and documentation support for existing institutions and organisations planning technical programmes. Approval decisions remain with the competent authorities.',
      'मौजूदा संस्थानों और तकनीकी कार्यक्रमों की योजना बना रहे संगठनों के लिए स्वतंत्र AICTE प्रक्रिया मार्गदर्शन और दस्तावेज़ सहायता। मंज़ूरी का निर्णय सक्षम प्राधिकरण लेते हैं।'
    );
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'description'; document.head.appendChild(meta); }
    meta.content = description;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = 'https://www.eyepek.com/services/aicte-documentation';
  }, [hi]);

  const groups = [
    {
      icon: FaUniversity,
      title: t('For existing colleges & universities', 'मौजूदा कॉलेज और विश्वविद्यालयों के लिए'),
      intro: t('Documentation organisation and process guidance for institutions reviewing applicable AICTE requirements.', 'लागू AICTE आवश्यकताओं की समीक्षा कर रहे संस्थानों के लिए दस्तावेज़ व्यवस्थित करने और प्रक्रिया संबंधी मार्गदर्शन।'),
      items: [
        t('Approval Process Handbook (APH) and official notice review', 'Approval Process Handbook (APH) और आधिकारिक सूचनाओं की समीक्षा'),
        t('Extension of Approval (EoA) document-readiness assistance, where applicable', 'जहाँ लागू हो, Extension of Approval (EoA) दस्तावेज़ तैयारी में सहायता'),
        t('Faculty, infrastructure, laboratory and institutional record organisation', 'फैकल्टी, इंफ्रास्ट्रक्चर, लैब और संस्थागत रिकॉर्ड व्यवस्थित करना'),
        t('Compliance, renewal and deficiency-response documentation support', 'अनुपालन, नवीनीकरण और कमी-संबंधी जवाब के दस्तावेज़ों में सहायता'),
      ],
    },
    {
      icon: FaBuilding,
      title: t('For organisations planning a new institution or technical programme', 'नया संस्थान या तकनीकी कार्यक्रम शुरू करने की योजना बना रहे संगठनों के लिए'),
      intro: t('Early-stage information and document planning, subject to the current rules for the institution type, programme and location.', 'संस्थान के प्रकार, कार्यक्रम और स्थान पर लागू वर्तमान नियमों के अनुसार शुरुआती जानकारी और दस्तावेज़ योजना।'),
      items: [
        t('Initial applicability and eligibility questions to verify with the competent authority', 'सक्षम प्राधिकरण से सत्यापित किए जाने वाले प्रारंभिक लागू नियम और पात्रता संबंधी प्रश्न'),
        t('Institutional, governance and infrastructure document checklist planning', 'संस्थागत, गवर्नेंस और इंफ्रास्ट्रक्चर दस्तावेज़ चेकलिस्ट की योजना'),
        t('Proposed programme and course nomenclature research against current official references', 'वर्तमान आधिकारिक संदर्भों के आधार पर प्रस्तावित कार्यक्रम और कोर्स नाम की जाँच'),
        t('Curriculum, syllabus and supporting proposal document organisation', 'करिकुलम, सिलेबस और प्रस्ताव के सहायक दस्तावेज़ व्यवस्थित करना'),
      ],
    },
  ];

  const process = [
    t('Understand your institution, programme and academic session.', 'आपके संस्थान, कार्यक्रम और शैक्षणिक सत्र को समझना।'),
    t('Identify the current official handbook, notices and authority-specific checklist.', 'वर्तमान आधिकारिक हैंडबुक, सूचनाएँ और प्राधिकरण की चेकलिस्ट पहचानना।'),
    t('Prepare a tailored document tracker and organise the records supplied by the institution.', 'संस्थान द्वारा दिए गए रिकॉर्ड व्यवस्थित कर उसके अनुसार दस्तावेज़ ट्रैकर तैयार करना।'),
    t('The institution reviews and submits through the prescribed official channel; the authority makes the decision.', 'संस्थान निर्धारित आधिकारिक माध्यम से समीक्षा करके आवेदन जमा करता है; निर्णय संबंधित प्राधिकरण लेता है।'),
  ];

  const documents = [
    t('Institution and promoter details, where applicable', 'संस्थान और प्रवर्तक का विवरण, जहाँ लागू हो'),
    t('Governance and registration records, as applicable', 'लागू होने पर गवर्नेंस और पंजीकरण रिकॉर्ड'),
    t('Faculty qualifications and appointment records', 'फैकल्टी की योग्यता और नियुक्ति रिकॉर्ड'),
    t('Land, building, laboratories and infrastructure information, where required', 'जहाँ आवश्यक हो, भूमि, भवन, लैब और इंफ्रास्ट्रक्चर की जानकारी'),
    t('Programme details, curriculum and syllabus', 'कार्यक्रम का विवरण, करिकुलम और सिलेबस'),
    t('Previous approval and compliance records, if the institution already has them', 'यदि संस्थान के पास हों तो पुराने अनुमोदन और अनुपालन रिकॉर्ड'),
  ];

  const faqs = [
    [t('Does EYEPEK grant AICTE approval?', 'क्या EYEPEK AICTE की मंज़ूरी देता है?'), t('No. EYEPEK is an independent documentation and process-support provider. Only AICTE and the competent authorities can grant approvals or make regulatory decisions.', 'नहीं। EYEPEK स्वतंत्र दस्तावेज़ और प्रक्रिया सहायता प्रदाता है। मंज़ूरी और नियामक निर्णय केवल AICTE और सक्षम प्राधिकरण लेते हैं।')],
    [t('Can a new college automatically apply for AICTE approval?', 'क्या नया कॉलेज सीधे AICTE मंज़ूरी के लिए आवेदन कर सकता है?'), t('Not necessarily. The applicable route depends on the institution type, programme, state and current regulations. Confirm eligibility and the required process with the relevant authority before proceeding.', 'ज़रूरी नहीं। लागू प्रक्रिया संस्थान के प्रकार, कार्यक्रम, राज्य और वर्तमान नियमों पर निर्भर करती है। आगे बढ़ने से पहले संबंधित प्राधिकरण से पात्रता और प्रक्रिया की पुष्टि करें।')],
    [t('Can EYEPEK help with a new course name?', 'क्या EYEPEK नए कोर्स के नाम के लिए सहायता कर सकता है?'), t('EYEPEK can help review official nomenclature references and organise a proposal. Whether a proposal window is open, and whether prior concurrence is required, must be confirmed from the latest AICTE notice and portal.', 'EYEPEK आधिकारिक नामकरण संदर्भों की समीक्षा और प्रस्ताव व्यवस्थित करने में मदद कर सकता है। प्रस्ताव जमा करने की अवधि और पूर्व सहमति की आवश्यकता नवीनतम AICTE सूचना और पोर्टल से सत्यापित करनी होगी।')],
    [t('Is approval guaranteed?', 'क्या मंज़ूरी की गारंटी है?'), t('No. EYEPEK does not guarantee approval, affiliation, recognition, inspection outcomes or application acceptance.', 'नहीं। EYEPEK मंज़ूरी, संबद्धता, मान्यता, निरीक्षण परिणाम या आवेदन स्वीकार होने की गारंटी नहीं देता।')],
  ];

  return (
    <main className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#102f5c] via-[#164b86] to-[#0e3264] text-white">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-orange-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-orange-300">{t('EYEPEK · Institutional Services', 'EYEPEK · संस्थागत सेवाएँ')}</p>
          <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight text-white sm:text-5xl">{t('AICTE Documentation & Institutional Support', 'AICTE दस्तावेज़ और संस्थागत सहायता')}</h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg">{t('Independent process guidance and documentation support for existing institutions and organisations planning technical programmes.', 'मौजूदा संस्थानों और तकनीकी कार्यक्रमों की योजना बना रहे संगठनों के लिए स्वतंत्र प्रक्रिया मार्गदर्शन और दस्तावेज़ सहायता।')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20I%20need%20AICTE%20documentation%20support." className="inline-flex items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 font-extrabold text-[#102b4e] shadow-lg hover:bg-orange-300"><FaWhatsapp />{t('WhatsApp Enquiry', 'WhatsApp पर पूछताछ')}</a>
            <a href="tel:+917004374250" className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 font-bold text-white hover:bg-white/10"><FaPhoneAlt />{t('Call EYEPEK', 'EYEPEK को कॉल करें')}</a>
          </div>
          <p className="mt-5 text-xs leading-6 text-blue-100">{t('Independent service provider · No government affiliation · No approval guarantee', 'स्वतंत्र सेवा प्रदाता · सरकारी संबद्धता नहीं · मंज़ूरी की गारंटी नहीं')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">{t('Who we support', 'हम किनकी सहायता करते हैं')}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#102b4e]">{t('Support aligned to your institution’s stage', 'आपके संस्थान की स्थिति के अनुसार सहायता')}</h2>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {groups.map(({ icon: Icon, title, intro, items }) => <article key={title} className="rounded-3xl border border-blue-100 bg-white p-7 shadow-[0_16px_50px_rgba(16,43,78,0.07)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl text-blue-800"><Icon /></div>
            <h3 className="mt-5 text-xl font-extrabold text-[#102b4e]">{title}</h3>
            <p className="mt-3 leading-7 text-slate-600">{intro}</p>
            <ul className="mt-5 space-y-3">{items.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><FaCheckCircle className="mt-1 shrink-0 text-orange-500" />{item}</li>)}</ul>
          </article>)}
        </div>
      </section>

      <section className="bg-[#f5f8fd]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:px-10">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-orange-700">{t('Our workflow', 'हमारी कार्य प्रक्रिया')}</p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#102b4e]">{t('A clear, document-first process', 'स्पष्ट और दस्तावेज़-आधारित प्रक्रिया')}</h2>
            <ol className="mt-7 space-y-5">{process.map((item, index) => <li key={item} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#123b72] text-sm font-extrabold text-white">{index + 1}</span><p className="pt-1 leading-7 text-slate-700">{item}</p></li>)}</ol>
          </div>
          <aside className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm">
            <div className="flex items-center gap-3"><FaFileAlt className="text-2xl text-orange-600" /><h3 className="text-xl font-extrabold">{t('Documents that may be reviewed', 'जिन दस्तावेज़ों की समीक्षा हो सकती है')}</h3></div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{t('The exact checklist varies by institution, programme, state and current official process. The items below are indicative only.', 'सटीक चेकलिस्ट संस्थान, कार्यक्रम, राज्य और वर्तमान आधिकारिक प्रक्रिया के अनुसार बदलती है। नीचे दी गई सूची केवल संकेतात्मक है।')}</p>
            <ul className="mt-5 space-y-3">{documents.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-700"><FaClipboardCheck className="mt-1 shrink-0 text-blue-700" />{item}</li>)}</ul>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-blue-800">{t('Official references', 'आधिकारिक संदर्भ')}</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#102b4e]">{t('Verify current requirements at the source', 'वर्तमान आवश्यकताओं की पुष्टि आधिकारिक स्रोत से करें')}</h2>
          <p className="mt-3 leading-7 text-slate-700">{t('AICTE handbooks, public notices and portal instructions can change by academic session and application category. Use the latest material published by AICTE rather than relying on an old checklist or a third-party summary.', 'AICTE की हैंडबुक, सार्वजनिक सूचनाएँ और पोर्टल निर्देश शैक्षणिक सत्र और आवेदन श्रेणी के अनुसार बदल सकते हैं। पुराने चेकलिस्ट या किसी तीसरे पक्ष के सारांश के बजाय AICTE द्वारा प्रकाशित नवीनतम सामग्री देखें।')}</p>
          <ul className="mt-5 space-y-3 text-sm leading-6">
            <li><a className="font-bold text-blue-900 underline underline-offset-4" href="https://www.aicte-india.org/" target="_blank" rel="noreferrer">{t('AICTE official website and current notices', 'AICTE की आधिकारिक वेबसाइट और नवीनतम सूचनाएँ')}</a></li>
            <li><a className="font-bold text-blue-900 underline underline-offset-4" href="https://www.aicte.gov.in/sites/default/files/APH%20Final.pdf" target="_blank" rel="noreferrer">{t('AICTE Approval Process Handbook 2024–25 to 2026–27 (official PDF; verify later-session notices separately)', 'AICTE Approval Process Handbook 2024–25 से 2026–27 (आधिकारिक PDF; बाद के सत्रों की सूचनाएँ अलग से सत्यापित करें)')}</a></li>
            <li><a className="font-bold text-blue-900 underline underline-offset-4" href="https://www.ugc.gov.in/regulations/" target="_blank" rel="noreferrer">{t('UGC official regulations', 'UGC के आधिकारिक नियम')}</a></li>
            <li><a className="font-bold text-blue-900 underline underline-offset-4" href="https://www.ugc.gov.in/regulations/UGC_Regulations_college" target="_blank" rel="noreferrer">{t('UGC regulations for college affiliation', 'कॉलेज संबद्धता के लिए UGC नियम')}</a></li>
          </ul>
          <p className="mt-5 text-xs leading-6 text-slate-600">{t('These links are starting points for verification, not a statement that every rule applies to every institution or programme. Confirm applicability with the relevant authority and affiliating university.', 'ये लिंक सत्यापन के शुरुआती स्रोत हैं; इसका अर्थ यह नहीं कि हर नियम हर संस्थान या कार्यक्रम पर लागू होता है। लागू होने की पुष्टि संबंधित प्राधिकरण और संबद्ध विश्वविद्यालय से करें।')}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <h2 className="text-3xl font-extrabold">{t('Frequently asked questions', 'अक्सर पूछे जाने वाले सवाल')}</h2>
        <div className="mt-6 divide-y divide-slate-200">{faqs.map(([q, a]) => <details key={q} className="py-5"><summary className="cursor-pointer font-bold text-[#102b4e]">{q}</summary><p className="mt-3 leading-7 text-slate-600">{a}</p></details>)}</div>
      </section>

      <section className="bg-[#102f5c] px-5 py-12 text-center text-white sm:px-8">
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">{t('Discuss your institution’s requirement with EYEPEK', 'अपने संस्थान की आवश्यकता पर EYEPEK से बात करें')}</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-blue-100">{t('Share your institution type, programme, state and current stage. We will help clarify the documentation scope and next steps.', 'अपने संस्थान का प्रकार, कार्यक्रम, राज्य और वर्तमान स्थिति बताएँ। हम दस्तावेज़ों के दायरे और अगले कदम समझने में मदद करेंगे।')}</p>
        <a href="https://wa.me/917004374250?text=Hello%20EYEPEK%2C%20please%20guide%20me%20about%20AICTE%20documentation." className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-400 px-6 py-3 font-extrabold text-[#102b4e] hover:bg-orange-300">{t('Start an enquiry', 'पूछताछ शुरू करें')} <FaArrowRight /></a>
        <p className="mt-5 text-xs leading-6 text-blue-200">{t('EYEPEK is not AICTE and is not affiliated with any government regulator. All applications must be verified and submitted by the institution through the prescribed official channel. Regulatory decisions are made only by the competent authority.', 'EYEPEK, AICTE नहीं है और किसी सरकारी नियामक संस्था से संबद्ध नहीं है। सभी आवेदन संस्थान द्वारा निर्धारित आधिकारिक माध्यम से सत्यापित करके जमा किए जाने चाहिए। नियामक निर्णय केवल सक्षम प्राधिकरण लेता है।')}</p>
        <Link to="/contact?service=AICTE%20documentation" className="mt-4 inline-block text-sm font-bold text-white underline underline-offset-4">{t('Contact page', 'संपर्क पेज')}</Link>
      </section>
    </main>
  );
};

export default AICTESupport;
