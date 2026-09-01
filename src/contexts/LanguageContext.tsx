import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Language = "en" | "ar";

type Dict = Record<string, string>;

const translations: Record<Language, Dict> = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.machinery": "Machinery",
    "nav.cars": "Cars",
    "nav.accessories": "Accessories",
    "nav.investment": "Investment",
    "nav.testimonials": "Testimonials",
    "nav.contact": "Contact",
    "nav.selection": "Selection",
    "hero.tag": "Est. 2014 — Sultanate of Oman",
    "hero.subtitle": "Heavy Machinery • Luxury 4×4 • Touring Gear",
    "hero.cta1": "Explore Range",
    "hero.cta2": "Build Inquiry",
    "contact.tag": "Get in Touch",
    "contact.title": "Contact",
    "contact.us": "Us",
    "contact.intro": "Visit our showroom in Muscat or reach our team directly.",
    "contact.whatsapp": "WhatsApp",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.location": "Showroom",
    "contact.chat": "Chat on WhatsApp",
    "machine.back": "Back to Machinery",
    "machine.specs": "Full Specifications",
    "machine.features": "Key Features",
    "machine.download": "Download Spec Sheet (PDF)",
    "machine.add": "Add to Selection",
    "machine.inquire": "Inquire on WhatsApp",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.machinery": "المعدات",
    "nav.cars": "السيارات",
    "nav.accessories": "الملحقات",
    "nav.investment": "الاستثمار",
    "nav.testimonials": "آراء العملاء",
    "nav.contact": "اتصل بنا",
    "nav.selection": "القائمة",
    "hero.tag": "تأسست 2014 — سلطنة عُمان",
    "hero.subtitle": "معدات ثقيلة • سيارات فاخرة • معدات سفر",
    "hero.cta1": "استعرض المجموعة",
    "hero.cta2": "أنشئ استفسارك",
    "contact.tag": "تواصل معنا",
    "contact.title": "اتصل",
    "contact.us": "بنا",
    "contact.intro": "زر معرضنا في مسقط أو تواصل مع فريقنا مباشرة.",
    "contact.whatsapp": "واتساب",
    "contact.phone": "الهاتف",
    "contact.email": "البريد",
    "contact.location": "المعرض",
    "contact.chat": "محادثة عبر واتساب",
    "machine.back": "العودة للمعدات",
    "machine.specs": "المواصفات الكاملة",
    "machine.features": "المميزات الرئيسية",
    "machine.download": "تحميل ورقة المواصفات",
    "machine.add": "أضف إلى القائمة",
    "machine.inquire": "استفسر عبر واتساب",
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    return (localStorage.getItem("adnex-lang") as Language) || "en";
  });

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    localStorage.setItem("adnex-lang", lang);
  }, [lang, dir]);

  const setLang = (l: Language) => setLangState(l);
  const t = (key: string) => translations[lang][key] ?? translations.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};