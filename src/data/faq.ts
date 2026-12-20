export interface FaqItem {
  id: string;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
}

export const MACHINERY_FAQ: FaqItem[] = [
  {
    id: "inspect",
    question: {
      en: "Can I inspect heavy machinery in Ghala, Muscat before buying?",
      ar: "هل يمكنني معاينة المعدات الثقيلة في غلا، مسقط قبل الشراء؟",
    },
    answer: {
      en: "Yes. Buyers can inspect machines at the ADNEX yard in Ghala Industrial Area, Muscat, Saturday to Thursday, 08:00–19:00. Message WhatsApp +968 9867 5132 to book a viewing.",
      ar: "نعم. يمكن للمشترين معاينة المعدات في ساحة أدنكس بالمنطقة الصناعية بغلا، مسقط، من السبت إلى الخميس، 08:00–19:00. راسلونا عبر واتساب +968 9867 5132 لحجز موعد.",
    },
  },
  {
    id: "gcc-export",
    question: {
      en: "Does ADNEX export construction equipment across the GCC?",
      ar: "هل تصدّر أدنكس معدات الإنشاءات إلى دول الخليج؟",
    },
    answer: {
      en: "Yes. ADNEX supplies and ships heavy machinery and spare parts from Muscat to buyers in Oman and across the GCC, including the UAE, Saudi Arabia, Qatar, Kuwait and Bahrain. Shipping, customs and delivery are confirmed per unit.",
      ar: "نعم. تورّد أدنكس وتشحن المعدات الثقيلة وقطع الغيار من مسقط إلى المشترين في عُمان ودول الخليج، بما فيها الإمارات والسعودية وقطر والكويت والبحرين. يتم تأكيد الشحن والتخليص والتسليم لكل وحدة.",
    },
  },
  {
    id: "spare-parts",
    question: {
      en: "Are heavy machinery spare parts available in Oman?",
      ar: "هل تتوفر قطع غيار المعدات الثقيلة في عُمان؟",
    },
    answer: {
      en: "Yes. ADNEX supplies JCB and other construction-equipment spare parts in Muscat, including engines, hydraulics, filters, undercarriage and wear parts. Ask on WhatsApp with the machine model and part number.",
      ar: "نعم. توفر أدنكس قطع غيار JCB ومعدات الإنشاءات في مسقط، بما فيها المحركات والأنظمة الهيدروليكية والفلاتر والجنزير وقطع التآكل. أرسل طراز الآلة ورقم القطعة عبر واتساب.",
    },
  },
  {
    id: "whatsapp",
    question: {
      en: "How do I enquire about a machine on WhatsApp?",
      ar: "كيف أستفسر عن آلة عبر واتساب؟",
    },
    answer: {
      en: "Open WhatsApp to +968 9867 5132 or use Enquire on any listing. Share the model, year and whether you need inspection in Muscat or GCC delivery. The team replies with availability, photos and pricing.",
      ar: "افتح واتساب على +968 9867 5132 أو استخدم زر الاستفسار في أي إعلان. أرسل الطراز والسنة وما إذا كنت تحتاج معاينة في مسقط أو تسليمًا في الخليج. يرد الفريق بالتوفر والصور والأسعار.",
    },
  },
  {
    id: "verified",
    question: {
      en: "Is the machinery verified before sale?",
      ar: "هل يتم التحقق من المعدات قبل البيع؟",
    },
    answer: {
      en: "Yes. ADNEX inspects and documents stock before it is offered. Buyers receive the available specifications, hours or condition notes, and can verify the unit in Ghala before committing.",
      ar: "نعم. تفحص أدنكس المخزون وتوثّقه قبل عرضه. يحصل المشتري على المواصفات المتاحة وساعات التشغيل أو ملاحظات الحالة، ويمكنه التحقق من الوحدة في غلا قبل الالتزام.",
    },
  },
  {
    id: "categories",
    question: {
      en: "Which machines can I buy from ADNEX in Muscat?",
      ar: "ما المعدات التي يمكنني شراؤها من أدنكس في مسقط؟",
    },
    answer: {
      en: "ADNEX lists excavators, wheel loaders, backhoe loaders, bulldozers, mobile cranes, forklifts, dump trucks, telehandlers, piling rigs, spare parts and 4x4 vehicles for sale in Muscat, Oman, with supply across the GCC.",
      ar: "تعرض أدنكس حفارات ولودرات وحفارات لودر وجرافات ورافعات متحركة ورافعات شوكية وشاحنات قلابة ورافعات تلسكوبية وآلات ركائز وقطع غيار وسيارات دفع رباعي للبيع في مسقط، عُمان، مع التوريد إلى دول الخليج.",
    },
  },
];

export function faqJsonLd(lang: "en" | "ar") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MACHINERY_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question[lang],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer[lang],
      },
    })),
  };
}
