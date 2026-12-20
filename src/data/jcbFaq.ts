interface FaqItem {
  id: string;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
}

export const JCB_FAQ: FaqItem[] = [
  {
    id: "used-jcb-oman",
    question: {
      en: "Where can I buy a used JCB for sale in Oman?",
      ar: "أين يمكنني شراء JCB مستعملة للبيع في عُمان؟",
    },
    answer: {
      en: "ADNEX lists used JCB backhoe loaders, excavators and telehandlers for buyers in Muscat and across Oman. Inspect stock in Ghala Industrial Area, then confirm hours, condition and paperwork on WhatsApp +968 9867 5132.",
      ar: "تعرض أدنكس حفارات لودر وحفارات ورافعات تلسكوبية JCB مستعملة للمشترين في مسقط وعُمان. عاين المخزون في المنطقة الصناعية بغلا، ثم أكّد ساعات التشغيل والحالة والأوراق عبر واتساب +968 9867 5132.",
    },
  },
  {
    id: "jcb-muscat",
    question: {
      en: "Can I inspect a JCB in Muscat before I buy?",
      ar: "هل يمكنني معاينة JCB في مسقط قبل الشراء؟",
    },
    answer: {
      en: "Yes. Book a viewing at the ADNEX yard in Ghala Industrial Area, Muscat, Saturday to Thursday, 08:00–19:00. Bring the model you want — JCB 3CX, 4CX, 3DX or a JCB excavator — and we walk the machine with you.",
      ar: "نعم. احجز موعد معاينة في ساحة أدنكس بالمنطقة الصناعية بغلا، مسقط، من السبت إلى الخميس، 08:00–19:00. حدّد الطراز المطلوب — JCB 3CX أو 4CX أو 3DX أو حفارة JCB — ونعاين الآلة معك.",
    },
  },
  {
    id: "jcb-3cx-4cx",
    question: {
      en: "Do you supply JCB 3CX and JCB 4CX backhoe loaders in Oman?",
      ar: "هل توفرون حفارات لودر JCB 3CX وJCB 4CX في عُمان؟",
    },
    answer: {
      en: "Yes. ADNEX sources JCB 3CX, 3DX Super and 4CX backhoe loaders for utilities, civil and municipal work in Oman. Availability changes, so ask for the current hours, tyres, hydraulics and price before you travel.",
      ar: "نعم. تورّد أدنكس حفارات لودر JCB 3CX و3DX Super و4CX لأعمال المرافق والإنشاءات والبلديات في عُمان. يتغير التوفر، لذا اطلب ساعات التشغيل والإطارات والهيدروليك والسعر قبل الزيارة.",
    },
  },
  {
    id: "jcb-excavator",
    question: {
      en: "Are used JCB excavators available in Muscat?",
      ar: "هل تتوفر حفارات JCB مستعملة في مسقط؟",
    },
    answer: {
      en: "ADNEX supplies JCB excavators alongside other tracked machines. Share the tonnage and job type on WhatsApp and we match a used unit that can be inspected in Ghala or shipped across the GCC.",
      ar: "تورّد أدنكس حفارات JCB إلى جانب المعدات المجنزرة الأخرى. أرسل الحمولة ونوع العمل عبر واتساب لنطابق وحدة مستعملة يمكن معاينتها في غلا أو شحنها إلى دول الخليج.",
    },
  },
  {
    id: "jcb-parts",
    question: {
      en: "Can I get JCB spare parts in Muscat?",
      ar: "هل يمكنني الحصول على قطع غيار JCB في مسقط؟",
    },
    answer: {
      en: "Yes. ADNEX supplies JCB spare parts in Muscat, including filters, hydraulics, engine, undercarriage and wear parts. Send the machine model and part number on WhatsApp for a match.",
      ar: "نعم. توفر أدنكس قطع غيار JCB في مسقط، بما فيها الفلاتر والهيدروليك والمحرك والجنزير وقطع التآكل. أرسل طراز الآلة ورقم القطعة عبر واتساب للمطابقة.",
    },
  },
  {
    id: "jcb-gcc",
    question: {
      en: "Does ADNEX export used JCBs from Oman to the GCC?",
      ar: "هل تصدّر أدنكس معدات JCB المستعملة من عُمان إلى دول الخليج؟",
    },
    answer: {
      en: "Yes. After inspection in Ghala, ADNEX can arrange GCC export support for used JCB machines, including shipping and customs coordination for the UAE, Saudi Arabia, Qatar, Kuwait and Bahrain.",
      ar: "نعم. بعد المعاينة في غلا يمكن لأدنكس ترتيب دعم التصدير إلى الخليج لمعدات JCB المستعملة، بما في ذلك الشحن والتخليص للإمارات والسعودية وقطر والكويت والبحرين.",
    },
  },
];

export function jcbFaqJsonLd(lang: "en" | "ar") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: JCB_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question[lang],
      acceptedAnswer: { "@type": "Answer", text: item.answer[lang] },
    })),
  };
}
