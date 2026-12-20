import { createContext, useContext, useEffect, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { languageFromPath, localizeHref, type Lang } from "@/lib/site";

export type Language = Lang;

type Dict = Record<string, string>;

const en: Dict = {
  // Navigation
  "nav.home": "Home",
  "nav.about": "About",
  "nav.machinery": "Machinery",
  "nav.cars": "Cars",
  "nav.spareParts": "Spare Parts",
  "nav.accessories": "Accessories",
  "nav.investment": "Investment",
  "nav.testimonials": "Testimonials",
  "nav.contact": "Contact",
  "nav.selection": "Selection",
  "nav.enquire": "Enquire",
  "nav.toggleMenu": "Toggle menu",
  "nav.toggleLanguage": "Toggle language",
  "nav.enquireWhatsApp": "Enquire on WhatsApp",

  // Hero
  "hero.tag": "Est. 2014 — Ghala Industrial Area, Muscat",
  "hero.h1": "Heavy Machinery, Spare Parts and 4x4 for Sale in Muscat",
  "hero.subtitle": "Heavy Machinery • Spare Parts • 4×4 Vehicles in Oman",
  "hero.imageAlt": "Heavy machinery and 4x4 vehicles at ADNEX, Ghala Industrial Area, Muscat",
  "hero.cta1": "Request a Quote",
  "hero.cta2": "Explore Products",
  "hero.scroll": "Scroll to about section",

  // About
  "about.tag": "Who We Are",
  "about.title1": "Built for the",
  "about.titleAccent": "Toughest",
  "about.title2": "Terrain",
  "about.p1":
    "ADNEX has led the heavy equipment and premium automotive trade in Muscat for over a decade. From our yard in Ghala Industrial Area we source, verify and deliver machinery, JCB spare parts and 4x4 vehicles across Oman.",
  "about.p2":
    "From JCB and CAT construction fleets to luxury 4×4 platforms and expedition-grade touring equipment, every unit is inspected, documented and supported by a full logistics chain — import, customs clearance and on-site delivery.",
  "about.stat.years": "Years in Operation",
  "about.stat.units": "Units Delivered",
  "about.stat.suppliers": "Global Suppliers",
  "about.stat.inspected": "Inspected Stock",
  "about.card1.title": "Proven Heritage",
  "about.card1.desc": "Twelve years of trusted premium imports across the GCC market.",
  "about.card2.title": "Global Sourcing",
  "about.card2.desc":
    "Direct manufacturer and auction partnerships across Europe, Asia and the Gulf.",
  "about.card3.title": "Full Logistics",
  "about.card3.desc":
    "End-to-end shipping, clearance and delivery managed in-house in Oman.",

  // Machinery
  "machinery.tag": "Heavy Equipment",
  "machinery.title": "Machinery",
  "machinery.titleAccent": "Section",
  "machinery.intro":
    "Heavy machinery for sale in Muscat, Oman. Top global brands — pick a brand to open its stock page.",
  "machinery.explore": "Explore Equipment",
  "machinery.selectBrand": "Select Brand → View Stock",
  "machinery.cat.backhoe-loader": "Backhoe Loader",
  "machinery.cat.wheel-loader": "Wheel Loader",
  "machinery.cat.excavator": "Excavator",
  "machinery.cat.dump-truck": "Dump Trucks",
  "machinery.cat.dump-trucks": "Dump Trucks",
  "machinery.cat.mobile-crane": "Mobile Crane",
  "machinery.cat.piling-machine": "Piling Machine",
  "machinery.cat.telehandler": "Telehandler",
  "machinery.cat.bulldozer": "Bulldozer",
  "machinery.cat.forklift": "Forklift",

  // Cars
  "cars.tag": "Premium Imports",
  "cars.title": "Cars by",
  "cars.titleAccent": "Category",
  "cars.cat.Sedans": "Sedans",
  "cars.cat.4×4 / Off-Road": "4×4 / Off-Road",
  "cars.cat.Luxury & Specialty": "Luxury & Specialty",
  "cars.cat.Hatchbacks": "Hatchbacks",

  // Spare parts
  "spare.tag": "Genuine & Aftermarket",
  "spare.title": "Machinery",
  "spare.titleAccent": "Spare Parts",
  "spare.intro":
    "JCB spare parts in Oman, plus engines, hydraulics, undercarriage and wear parts for construction fleets in Muscat.",
  "spare.subject": "Spare part",

  // Investment
  "invest.tag": "Supply Partnerships",
  "invest.title": "Investment &",
  "invest.titleAccent": "Consignment",
  "invest.cta": "Discuss Supply Terms on WhatsApp",
  "invest.waMessage": "Hello ADNEX, I would like to discuss supply / consignment terms.",
  "invest.tab1.label": "Oman Market",
  "invest.tab1.heading": "12+ Years of Oman Market Dominance",
  "invest.tab1.body": "Direct access to GCC buyers. We manage 100% local logistics.",
  "invest.tab1.p1": "Established buyer network across Oman, UAE and the wider GCC",
  "invest.tab1.p2": "In-house customs clearance, trucking and yard handling",
  "invest.tab1.p3": "Deep familiarity with Omani trade regulation and documentation",
  "invest.tab2.label": "Consignment Model",
  "invest.tab2.heading": "Zero-Risk Inventory Placement",
  "invest.tab2.body": "Ship equipment to us, we handle customs and display in Muscat.",
  "invest.tab2.p1": "No upfront placement fees — units stay under your ownership",
  "invest.tab2.p2": "Port clearance, inspection and yard display fully managed",
  "invest.tab2.p3": "Professional listing, photography and buyer qualification",
  "invest.tab3.label": "Secure Payouts",
  "invest.tab3.heading": "Transparent Escrow & 30-60 Day PDC",
  "invest.tab3.body": "Guaranteed funds disbursed within a structured credit cycle.",
  "invest.tab3.p1": "Escrow-backed settlement on every closed transaction",
  "invest.tab3.p2": "Post-dated cheque cycle of 30 to 60 days, contractually fixed",
  "invest.tab3.p3": "Full statement access — sale price, costs and net payout",

  // Testimonials
  "testi.tag": "Client Voices",
  "testi.title1": "What Our",
  "testi.titleAccent": "Clients",
  "testi.title2": "Say",
  "testi.1.name": "Mehfil Faizelum",
  "testi.1.role": "Fleet Manager",
  "testi.1.quote":
    "ADNEX delivered our Case excavator fleet on schedule and at a competitive price. Their after-sales support is unmatched in Oman.",
  "testi.2.name": "Faizel Impirio",
  "testi.2.role": "Project Director",
  "testi.2.quote":
    "Sourced a Range Rover Vogue and a G-Wagon through ADNEX. Smooth import, full paperwork, zero hassle. Genuine professionals.",
  "testi.3.name": "Jalwa Liyana",
  "testi.3.role": "Adventure Outfitter",
  "testi.3.quote":
    "Their roof tents and recovery gear are top tier. Quality kit, fair pricing, and they actually understand desert touring.",

  // Contact
  "contact.tag": "Get in Touch",
  "contact.title": "Contact",
  "contact.us": "Us",
  "contact.intro": "Visit Adnan Trading Services LLC (ADNEX) in Ghala Industrial Area, Muscat, or message us on WhatsApp.",
  "contact.hours": "Hours",
  "contact.hoursValue": "Saturday–Thursday, 08:00–19:00",
  "contact.openMaps": "Open in Google Maps",
  "local.forSale": "For sale in Muscat, Oman",
  "seo.homeDescription": "Buy heavy machinery, construction equipment, JCB spare parts and 4x4 vehicles in Muscat, Oman and the GCC. ADNEX — Adnan Trading Services LLC, Ghala Industrial Area. WhatsApp +968 9867 5132.",
  "contact.whatsapp": "WhatsApp",
  "contact.phone": "Phone",
  "contact.email": "Email",
  "contact.location": "Showroom",
  "contact.chat": "Chat on WhatsApp",
  "contact.mapTitle": "ADNEX Showroom — Muscat, Oman",
  "contact.waMessage": "Hello ADNEX, I would like to inquire about your products.",

  // Footer
  "footer.tagline": "Heavy Machinery · Spare Parts · Premium 4×4 — Sultanate of Oman",
  "footer.license":
    "Licensed for wholesale of construction, civil and petroleum engineering machinery and heavy equipment. Oman Commercial Registration active.",
  "footer.rights": "All rights reserved.",
  "footer.aboutLegal": "About & Legal",
  "footer.privacy": "Privacy Policy",
  "footer.terms": "Terms of Service",
  "footer.contactSupport": "Contact Support",
  "footer.ecosystem": "ADNEX Ecosystem",
  "footer.ecosystemIntro": "Explore the official divisions of ADNEX Solution.",
  "footer.legalNavigation": "Corporate and legal information",
  "about.dialogTitle": "Corporate & Legal Identity",
  "about.dialogDescription": "ADNEX World is the industrial and machinery division of ADNEX Solution, operated by Adnan Trading Services L.L.C.",
  "privacy.dialogTitle": "Privacy Policy",
  "privacy.dialogDescription": "How ADNEX Solution handles information submitted through this website.",
  "terms.dialogTitle": "Terms of Service",
  "terms.dialogDescription": "The terms that apply when using ADNEX World and contacting our team.",
  "contact.dialogTitle": "Contact Support",
  "contact.dialogDescription": "Reach the official ADNEX Solution business and support desks.",
  "contact.businessDesk": "Business Desk",
  "legal.operatingEntity": "Operating entity",
  "legal.parent": "Parent Legal Entity",
  "legal.cr": "Commercial Registration (CR No.)",
  "legal.tax": "Tax Identification Number (TIN)",
  "legal.license": "MoCIIP License",
  "legal.import": "Import Code",
  "legal.hq": "Headquarters",
  "privacy.body1": "We collect the contact, company and enquiry details you choose to submit so we can respond, qualify requests, manage lease or partnership applications, and provide customer support.",
  "privacy.body2": "We do not sell your personal information. Information may be processed by the service providers needed to operate this website, communications and customer records, subject to appropriate safeguards.",
  "privacy.body3": "You may request access, correction or deletion of your information by contacting adnan@adnex.world. Some records may be retained where required for legal, accounting or fraud-prevention purposes.",
  "terms.body1": "Website content is provided for general information and enquiry purposes. Product availability, specifications, pricing, investment terms and delivery dates are confirmed only through a separate written agreement.",
  "terms.body2": "You agree to provide accurate information and not misuse the website, interfere with its operation, or submit unlawful content. External division and marketplace links are provided for convenience and may have their own terms.",
  "terms.body3": "These terms are governed by the laws of the Sultanate of Oman. Questions about these terms may be sent to adnan@adnex.world.",

  // Enquire dialog
  "enquire.button": "Enquire on WhatsApp",
  "enquire.title": "Register to Enquire",
  "enquire.description": "share your business details and we continue on WhatsApp",
  "enquire.name": "Full name *",
  "enquire.namePlaceholder": "Full name",
  "enquire.company": "Company",
  "enquire.companyPlaceholder": "Company name",
  "enquire.email": "Business email *",
  "enquire.phone": "Phone / WhatsApp *",
  "enquire.submit": "Register & Continue on WhatsApp",
  "enquire.privacy": "Details used for this enquiry only",
  "enquire.errorTitle": "Could not save your details",
  "enquire.errorBody": "Please try again in a moment.",
  "enquire.waIntro": "Hello ADNEX, I would like to enquire about:",
  "enquire.waName": "Name",
  "enquire.waCompany": "Company",
  "enquire.waEmail": "Email",
  "enquire.waPhone": "Contact",
  "enquire.waClose": "Please share availability, specifications and pricing.",
  "enquire.askPrice": "Ask Price on WhatsApp",

  // Listings
  "listing.viewDetails": "View Details",
  "listing.models": "Available Models",
  "listing.inStock": "In stock — Oman",

  // Reviews
  "review.write": "Write a Review",
  "review.title": "Share your experience",
  "review.description": "Your review appears on this page immediately.",
  "review.name": "Your name *",
  "review.company": "Company",
  "review.rating": "Rating *",
  "review.body": "Your review *",
  "review.submit": "Publish review",
  "review.thanksTitle": "Thank you!",
  "review.thanksBody": "Your review is now live on the site.",
  "review.errorTitle": "Could not publish your review",
  "review.errorBody": "Please try again in a moment.",

  // Generic
  "common.whatsappGeneric": "Hello ADNEX, I would like to enquire.",
  "common.whatsappInfo": "Hello ADNEX, I'd like more information.",
  "common.back": "Back",
  "machine.back": "Back to Machinery",
  "machine.specs": "Full Specifications",
  "machine.features": "Key Features",
  "machine.download": "Download Spec Sheet (PDF)",
  "machine.add": "Add to Selection",
  "machine.inquire": "Inquire on WhatsApp",
  "cars.catDesc.Sedans": "Toyota, Nissan, BMW & Dodge — refined daily drivers and executive sedans.",
  "cars.catDesc.4×4 / Off-Road": "Jeep Wrangler, Ford Bronco & Suzuki Jimny — built for the dunes.",
  "cars.catDesc.Luxury & Specialty": "Mercedes G-Wagon, Range Rover Vogue & Lexus — flagship presence.",
  "cars.catDesc.Hatchbacks": "Premium compact hatchbacks — efficient, agile, city-ready.",
  "machinery.desc.backhoe-loader": "Versatile dig + load workhorses for utilities, civil and municipal jobs.",
  "machinery.desc.wheel-loader": "High-capacity loaders for aggregate, mining, and stockpile handling.",
  "machinery.desc.excavator": "Tracked hydraulic excavators for earthmoving, mining and demolition.",
  "machinery.desc.dump-truck": "Heavy haul tippers for sand, aggregate and bulk transport across the Gulf.",
  "machinery.desc.dump-trucks": "Heavy haul tippers for sand, aggregate and bulk transport across the Gulf.",
  "machinery.desc.mobile-crane": "Multi-axle all-terrain mobile cranes for heavy lifting on sites and ports.",
  "machinery.desc.piling-machine": "Tracked rotary drilling rigs for bored piles and deep foundation works.",
  "machinery.desc.telehandler": "Telescopic handlers for high-reach lifting, block work and steel erection.",
  "machinery.desc.bulldozer": "Crawler dozers for site clearance, road formation and heavy push work across Oman and the GCC.",
  "machinery.desc.forklift": "Industrial forklifts for warehouses, ports and yard handling in Muscat and the wider GCC.",
  "faq.tag": "Buyer questions",
  "faq.title": "Machinery and equipment FAQ",
  "faq.intro": "Straight answers for contractors and fleet buyers sourcing heavy machinery, spare parts and 4x4 vehicles from ADNEX in Muscat.",
  "faq.more": "Open the full FAQ page",
  "hub.machineryTitle": "Heavy machinery for sale in Oman",
  "hub.machineryIntro": "Browse excavators, wheel loaders, bulldozers, cranes, forklifts, dump trucks and more. Inspect stock in Ghala Industrial Area, Muscat, or enquire for GCC delivery.",
  "hub.spareTitle": "Heavy machinery spare parts in Oman",
  "hub.spareIntro": "JCB and construction-equipment spare parts supplied from Muscat, with WhatsApp enquiry for model and part-number matching.",
  "hub.carsTitle": "4x4 vehicles for sale in Muscat",
  "hub.carsIntro": "Premium 4x4 and executive vehicles available through ADNEX in Muscat, Oman, with inspection and paperwork support.",
  "brand.backToMachinery": "Back to Machinery",
  "brand.backToCars": "Back to Cars",
  "brand.stock": "Stock",
  "brand.collection": "Collection",
  "brand.breadcrumb": "Breadcrumb",
  "brand.machinery": "Machinery",
};

const ar: Dict = {
  "nav.home": "الرئيسية",
  "nav.about": "من نحن",
  "nav.machinery": "المعدات",
  "nav.cars": "السيارات",
  "nav.spareParts": "قطع الغيار",
  "nav.accessories": "الملحقات",
  "nav.investment": "الاستثمار",
  "nav.testimonials": "آراء العملاء",
  "nav.contact": "اتصل بنا",
  "nav.selection": "القائمة",
  "nav.enquire": "استفسار",
  "nav.toggleMenu": "فتح القائمة",
  "nav.toggleLanguage": "تغيير اللغة",
  "nav.enquireWhatsApp": "استفسر عبر واتساب",

  "hero.tag": "تأسست 2014 — المنطقة الصناعية بغلا، مسقط",
  "hero.h1": "معدات ثقيلة وقطع غيار وسيارات دفع رباعي للبيع في مسقط",
  "hero.subtitle": "معدات ثقيلة • قطع غيار • سيارات دفع رباعي في عُمان",
  "hero.imageAlt": "معدات ثقيلة وسيارات دفع رباعي لدى أدنكس في المنطقة الصناعية بغلا، مسقط",
  "hero.cta1": "اطلب عرض سعر",
  "hero.cta2": "استعرض المنتجات",
  "hero.scroll": "انتقل إلى قسم من نحن",

  "about.tag": "من نحن",
  "about.title1": "صُنعنا لأصعب",
  "about.titleAccent": "التضاريس",
  "about.title2": "",
  "about.p1":
    "تقود أدنكس تجارة المعدات الثقيلة والسيارات في مسقط منذ أكثر من عقد. من ساحتنا في المنطقة الصناعية بغلا نورّد ونفحص ونسلّم المعدات وقطع غيار JCB وسيارات الدفع الرباعي في عُمان.",
  "about.p2":
    "من أساطيل الإنشاءات JCB وCAT إلى مركبات الدفع الرباعي الفاخرة ومعدات الرحلات الاستكشافية، يتم فحص وتوثيق كل وحدة ودعمها بسلسلة لوجستية متكاملة — الاستيراد والتخليص الجمركي والتسليم في الموقع.",
  "about.stat.years": "سنة من الخبرة",
  "about.stat.units": "وحدة تم تسليمها",
  "about.stat.suppliers": "مورد عالمي",
  "about.stat.inspected": "مخزون مفحوص",
  "about.card1.title": "إرث موثوق",
  "about.card1.desc": "اثنا عشر عامًا من الاستيراد الفاخر الموثوق في أسواق دول الخليج.",
  "about.card2.title": "توريد عالمي",
  "about.card2.desc": "شراكات مباشرة مع المصنّعين والمزادات في أوروبا وآسيا والخليج.",
  "about.card3.title": "خدمات لوجستية متكاملة",
  "about.card3.desc": "الشحن والتخليص والتسليم بإدارة داخلية كاملة في عُمان.",

  "machinery.tag": "المعدات الثقيلة",
  "machinery.title": "قسم",
  "machinery.titleAccent": "المعدات",
  "machinery.intro":
    "معدات ثقيلة للبيع في مسقط، عُمان. أفضل العلامات العالمية — اختر العلامة لعرض المخزون.",
  "machinery.explore": "استعرض المعدات",
  "machinery.selectBrand": "اختر العلامة ← اعرض المخزون",
  "machinery.cat.backhoe-loader": "حفار لودر",
  "machinery.cat.wheel-loader": "لودر بعجلات",
  "machinery.cat.excavator": "حفارة",
  "machinery.cat.dump-truck": "شاحنات قلابة",
  "machinery.cat.dump-trucks": "شاحنات قلابة",
  "machinery.cat.mobile-crane": "رافعة متحركة",
  "machinery.cat.piling-machine": "آلة حفر الركائز",
  "machinery.cat.telehandler": "رافعة تلسكوبية",
  "machinery.cat.bulldozer": "جرافة",
  "machinery.cat.forklift": "رافعة شوكية",

  "cars.tag": "استيراد فاخر",
  "cars.title": "السيارات حسب",
  "cars.titleAccent": "الفئة",
  "cars.cat.Sedans": "سيارات سيدان",
  "cars.cat.4×4 / Off-Road": "دفع رباعي / طرق وعرة",
  "cars.cat.Luxury & Specialty": "الفاخرة والخاصة",
  "cars.cat.Hatchbacks": "هاتشباك",

  "spare.tag": "أصلية وتجارية",
  "spare.title": "قطع غيار",
  "spare.titleAccent": "المعدات",
  "spare.intro":
    "قطع غيار JCB في عُمان، مع المحركات والأنظمة الهيدروليكية وقطع التآكل لأساطيل الإنشاءات في مسقط.",
  "spare.subject": "قطعة غيار",

  "invest.tag": "شراكات التوريد",
  "invest.title": "الاستثمار",
  "invest.titleAccent": "والشحن بالأمانة",
  "invest.cta": "ناقش شروط التوريد عبر واتساب",
  "invest.waMessage": "مرحبًا أدنكس، أود مناقشة شروط التوريد / الشحن بالأمانة.",
  "invest.tab1.label": "سوق عُمان",
  "invest.tab1.heading": "أكثر من 12 عامًا من الريادة في السوق العُماني",
  "invest.tab1.body": "وصول مباشر إلى المشترين في الخليج وإدارة كاملة للخدمات اللوجستية المحلية.",
  "invest.tab1.p1": "شبكة مشترين راسخة في عُمان والإمارات ودول الخليج",
  "invest.tab1.p2": "تخليص جمركي ونقل ومناولة داخل الساحات بإدارة داخلية",
  "invest.tab1.p3": "معرفة عميقة بأنظمة التجارة والمستندات في عُمان",
  "invest.tab2.label": "نموذج الأمانة",
  "invest.tab2.heading": "عرض مخزون بدون مخاطر",
  "invest.tab2.body": "أرسل المعدات إلينا، ونتولى التخليص والعرض في مسقط.",
  "invest.tab2.p1": "بدون رسوم مقدمة — تبقى الوحدات مملوكة لك",
  "invest.tab2.p2": "إدارة كاملة للتخليص والفحص والعرض في الساحة",
  "invest.tab2.p3": "إدراج احترافي وتصوير وتأهيل للمشترين",
  "invest.tab3.label": "مدفوعات آمنة",
  "invest.tab3.heading": "ضمان شفاف وشيكات آجلة 30-60 يومًا",
  "invest.tab3.body": "أموال مضمونة تُصرف ضمن دورة ائتمانية منظمة.",
  "invest.tab3.p1": "تسوية مضمونة عبر حساب ضمان لكل صفقة مغلقة",
  "invest.tab3.p2": "دورة شيكات آجلة من 30 إلى 60 يومًا محددة تعاقديًا",
  "invest.tab3.p3": "كشف حساب كامل — سعر البيع والتكاليف وصافي العائد",

  "testi.tag": "آراء عملائنا",
  "testi.title1": "ماذا يقول",
  "testi.titleAccent": "عملاؤنا",
  "testi.title2": "",
  "testi.1.name": "محفل فيصل",
  "testi.1.role": "مدير أسطول",
  "testi.1.quote":
    "سلّمت أدنكس أسطول الحفارات في الموعد المحدد وبسعر تنافسي، ودعم ما بعد البيع لديهم لا يُضاهى في عُمان.",
  "testi.2.name": "فيصل إمبيريو",
  "testi.2.role": "مدير مشاريع",
  "testi.2.quote":
    "استوردت رينج روفر وجي كلاس عبر أدنكس. استيراد سلس وأوراق كاملة دون أي عناء. محترفون بحق.",
  "testi.3.name": "جلوة ليانا",
  "testi.3.role": "مجهّزة رحلات",
  "testi.3.quote":
    "خيام السطح ومعدات الإنقاذ لديهم من الطراز الأول، جودة عالية وأسعار عادلة وفهم حقيقي لرحلات الصحراء.",

  "contact.tag": "تواصل معنا",
  "contact.title": "اتصل",
  "contact.us": "بنا",
  "contact.intro": "زوروا عدنان للتجارة (أدنكس) في المنطقة الصناعية بغلا، مسقط، أو راسلونا عبر واتساب.",
  "contact.hours": "ساعات العمل",
  "contact.hoursValue": "السبت – الخميس، 08:00 – 19:00",
  "contact.openMaps": "افتح في خرائط جوجل",
  "local.forSale": "للبيع في مسقط، عُمان",
  "seo.homeDescription": "اشترِ معدات ثقيلة ومعدات إنشاءات وقطع غيار JCB وسيارات دفع رباعي في مسقط، عُمان ودول الخليج. أدنكس — عدنان لخدمات التجارة، المنطقة الصناعية بغلا.",
  "contact.whatsapp": "واتساب",
  "contact.phone": "الهاتف",
  "contact.email": "البريد الإلكتروني",
  "contact.location": "المعرض",
  "contact.chat": "محادثة عبر واتساب",
  "contact.mapTitle": "معرض أدنكس — مسقط، عُمان",
  "contact.waMessage": "مرحبًا أدنكس، أود الاستفسار عن منتجاتكم.",

  "footer.tagline": "معدات ثقيلة · قطع غيار · دفع رباعي فاخر — سلطنة عُمان",
  "footer.license":
    "مرخّص لتجارة الجملة في معدات الإنشاءات والهندسة المدنية والبترولية والمعدات الثقيلة. السجل التجاري العُماني ساري.",
  "footer.rights": "جميع الحقوق محفوظة.",
  "footer.aboutLegal": "عن الشركة والمعلومات القانونية",
  "footer.privacy": "سياسة الخصوصية",
  "footer.terms": "شروط الخدمة",
  "footer.contactSupport": "اتصل بالدعم",
  "footer.ecosystem": "منظومة أدنكس",
  "footer.ecosystemIntro": "استكشف القطاعات الرسمية التابعة لأدنكس سوليوشن.",
  "footer.legalNavigation": "معلومات الشركة والمعلومات القانونية",
  "about.dialogTitle": "هوية الشركة والمعلومات القانونية",
  "about.dialogDescription": "أدنكس وورلد هو قطاع الصناعة والمعدات التابع لأدنكس سوليوشن، وتديره شركة عدنان للخدمات التجارية ش.م.م.",
  "privacy.dialogTitle": "سياسة الخصوصية",
  "privacy.dialogDescription": "كيفية تعامل أدنكس سوليوشن مع المعلومات المقدمة عبر هذا الموقع.",
  "terms.dialogTitle": "شروط الخدمة",
  "terms.dialogDescription": "الشروط المعمول بها عند استخدام أدنكس وورلد والتواصل مع فريقنا.",
  "contact.dialogTitle": "اتصل بالدعم",
  "contact.dialogDescription": "تواصل مع مكتب الأعمال والدعم الرسمي لأدنكس سوليوشن.",
  "contact.businessDesk": "مكتب الأعمال",
  "legal.operatingEntity": "الجهة المشغّلة",
  "legal.parent": "الكيان القانوني الأم",
  "legal.cr": "السجل التجاري",
  "legal.tax": "الرقم الضريبي",
  "legal.license": "ترخيص وزارة التجارة والصناعة وترويج الاستثمار",
  "legal.import": "رمز الاستيراد",
  "legal.hq": "المقر الرئيسي",
  "privacy.body1": "نجمع بيانات التواصل والشركة والاستفسار التي تختار تقديمها للرد على طلباتك وإدارة طلبات التأجير أو الشراكة وتقديم دعم العملاء.",
  "privacy.body2": "لا نبيع معلوماتك الشخصية. قد تعالجها الجهات المزودة للخدمات اللازمة لتشغيل الموقع والاتصالات وسجلات العملاء وفق ضمانات مناسبة.",
  "privacy.body3": "يمكنك طلب الوصول إلى معلوماتك أو تصحيحها أو حذفها عبر adnan@adnex.world. وقد نحتفظ ببعض السجلات عندما تقتضي المتطلبات القانونية أو المحاسبية أو منع الاحتيال.",
  "terms.body1": "محتوى الموقع مخصص للمعلومات العامة والاستفسارات. ولا يتم تأكيد توفر المنتجات أو مواصفاتها أو أسعارها أو شروط الاستثمار أو مواعيد التسليم إلا باتفاق كتابي منفصل.",
  "terms.body2": "توافق على تقديم معلومات صحيحة وعدم إساءة استخدام الموقع أو تعطيله أو إرسال محتوى غير قانوني. وقد تخضع روابط القطاعات والمنصات الخارجية لشروطها الخاصة.",
  "terms.body3": "تخضع هذه الشروط لقوانين سلطنة عُمان. ويمكن إرسال الاستفسارات المتعلقة بها إلى adnan@adnex.world.",

  "enquire.button": "استفسر عبر واتساب",
  "enquire.title": "سجّل للاستفسار",
  "enquire.description": "شارك بيانات شركتك وسنكمل المحادثة عبر واتساب",
  "enquire.name": "الاسم الكامل *",
  "enquire.namePlaceholder": "الاسم الكامل",
  "enquire.company": "الشركة",
  "enquire.companyPlaceholder": "اسم الشركة",
  "enquire.email": "البريد الإلكتروني للعمل *",
  "enquire.phone": "الهاتف / واتساب *",
  "enquire.submit": "سجّل وتابع عبر واتساب",
  "enquire.privacy": "تُستخدم البيانات لهذا الاستفسار فقط",
  "enquire.errorTitle": "تعذّر حفظ بياناتك",
  "enquire.errorBody": "يرجى المحاولة مرة أخرى بعد قليل.",
  "enquire.waIntro": "مرحبًا أدنكس، أود الاستفسار عن:",
  "enquire.waName": "الاسم",
  "enquire.waCompany": "الشركة",
  "enquire.waEmail": "البريد الإلكتروني",
  "enquire.waPhone": "رقم التواصل",
  "enquire.waClose": "يرجى إرسال التوفر والمواصفات والأسعار.",
  "enquire.askPrice": "اسأل عن السعر عبر واتساب",

  "listing.viewDetails": "عرض التفاصيل",
  "listing.models": "الموديلات المتوفرة",
  "listing.inStock": "متوفر — عُمان",

  "review.write": "اكتب تقييمًا",
  "review.title": "شاركنا تجربتك",
  "review.description": "سيظهر تقييمك على الصفحة فورًا.",
  "review.name": "اسمك *",
  "review.company": "الشركة",
  "review.rating": "التقييم *",
  "review.body": "نص التقييم *",
  "review.submit": "نشر التقييم",
  "review.thanksTitle": "شكرًا لك!",
  "review.thanksBody": "تم نشر تقييمك على الموقع.",
  "review.errorTitle": "تعذّر نشر التقييم",
  "review.errorBody": "يرجى المحاولة مرة أخرى بعد قليل.",

  "common.whatsappGeneric": "مرحبًا أدنكس، أود الاستفسار.",
  "common.whatsappInfo": "مرحبًا أدنكس، أود الحصول على مزيد من المعلومات.",
  "common.back": "رجوع",
  "machine.back": "العودة للمعدات",
  "machine.specs": "المواصفات الكاملة",
  "machine.features": "المميزات الرئيسية",
  "machine.download": "تحميل ورقة المواصفات",
  "machine.add": "أضف إلى القائمة",
  "machine.inquire": "استفسر عبر واتساب",
  "cars.catDesc.Sedans": "تويوتا ونيسان وبي إم دبليو ودودج — سيارات يومية وتنفيذية أنيقة.",
  "cars.catDesc.4×4 / Off-Road": "جيب رانجلر وفورد برونكو وسوزوكي جيمني — مصممة للكثبان الرملية.",
  "cars.catDesc.Luxury & Specialty": "مرسيدس جي كلاس ورينج روفر فوج ولكزس — حضور استثنائي.",
  "cars.catDesc.Hatchbacks": "سيارات هاتشباك مدمجة فاخرة — اقتصادية ورشيقة ومناسبة للمدينة.",
  "machinery.desc.backhoe-loader": "معدات متعددة الاستخدامات للحفر والتحميل في أعمال المرافق والبلديات والإنشاءات المدنية.",
  "machinery.desc.wheel-loader": "لودرات عالية السعة لمناولة الركام والتعدين وأكوام المواد.",
  "machinery.desc.excavator": "حفارات هيدروليكية مجنزرة لأعمال الحفر والتعدين والهدم.",
  "machinery.desc.dump-truck": "قلابات ثقيلة لنقل الرمل والركام والمواد السائبة في دول الخليج.",
  "machinery.desc.dump-trucks": "قلابات ثقيلة لنقل الرمل والركام والمواد السائبة في دول الخليج.",
  "machinery.desc.mobile-crane": "رافعات متحركة متعددة المحاور لجميع التضاريس للرفع الثقيل في المواقع والموانئ.",
  "machinery.desc.piling-machine": "حفارات دوارة مجنزرة لأعمال الركائز والأساسات العميقة.",
  "machinery.desc.telehandler": "رافعات تلسكوبية للرفع على ارتفاعات عالية وأعمال البلوك والهياكل المعدنية.",
  "machinery.desc.bulldozer": "جرافات مجنزرة لتسوية المواقع والطرق وأعمال الدفع الثقيل في عُمان ودول الخليج.",
  "machinery.desc.forklift": "رافعات شوكية صناعية للمستودعات والموانئ والساحات في مسقط ودول الخليج.",
  "faq.tag": "أسئلة المشترين",
  "faq.title": "أسئلة شائعة عن المعدات",
  "faq.intro": "إجابات مباشرة للمقاولين ومشتري الأساطيل حول المعدات الثقيلة وقطع الغيار وسيارات الدفع الرباعي من أدنكس في مسقط.",
  "faq.more": "افتح صفحة الأسئلة الكاملة",
  "hub.machineryTitle": "معدات ثقيلة للبيع في عُمان",
  "hub.machineryIntro": "تصفح الحفارات واللودرات والجرافات والرافعات والرافعات الشوكية والقلابات. عاين المخزون في المنطقة الصناعية بغلا، مسقط، أو استفسر عن التسليم في الخليج.",
  "hub.spareTitle": "قطع غيار المعدات الثقيلة في عُمان",
  "hub.spareIntro": "قطع غيار JCB ومعدات الإنشاءات من مسقط، مع استفسار واتساب لمطابقة الطراز ورقم القطعة.",
  "hub.carsTitle": "سيارات دفع رباعي للبيع في مسقط",
  "hub.carsIntro": "سيارات دفع رباعي ومركبات تنفيذية عبر أدنكس في مسقط، عُمان، مع المعاينة ودعم الأوراق.",
  "brand.backToMachinery": "العودة إلى المعدات",
  "brand.backToCars": "العودة إلى السيارات",
  "brand.stock": "المخزون",
  "brand.collection": "المجموعة",
  "brand.breadcrumb": "مسار التنقل",
  "brand.machinery": "المعدات",
};

const translations: Record<Language, Dict> = { en, ar };

interface LanguageContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  /** Translate a key. Optional fallback is used when the key is unknown. */
  t: (key: string, fallback?: string) => string;
  dir: "ltr" | "rtl";
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lang = languageFromPath(location.pathname);
  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.documentElement.classList.toggle("lang-ar", lang === "ar");
  }, [lang, dir]);

  const setLang = (next: Language) => {
    navigate(localizeHref(location.pathname + location.search + location.hash, next));
  };
  const t = (key: string, fallback?: string) =>
    translations[lang][key] || translations.en[key] || fallback || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, dir, isRtl: dir === "rtl" }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
};
