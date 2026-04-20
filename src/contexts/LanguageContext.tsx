import React, { createContext, useContext, useState, useEffect } from "react";

type Lang = "en" | "ar";

interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
}

const translations: Record<string, Record<Lang, string>> = {
  "nav.home": { en: "Home", ar: "الرئيسية" },
  "nav.about": { en: "About", ar: "من نحن" },
  "nav.menu": { en: "Menu", ar: "القائمة" },
  "nav.gallery": { en: "Gallery", ar: "المعرض" },
  "nav.contact": { en: "Contact", ar: "تواصل" },
  "hero.tagline": { en: "EST 2025", ar: "تأسست 2025" },
  "hero.title": { en: "Brewed to Perfection", ar: "مُحضّر بإتقان" },
  "hero.subtitle": { en: "No wrong orders, just different kinds of right", ar: "لا طلبات خاطئة، فقط أنواع مختلفة من الصواب" },
  "hero.viewMenu": { en: "View Menu", ar: "عرض القائمة" },
  "hero.orderNow": { en: "Order Now", ar: "اطلب الآن" },
  "about.title": { en: "Our Story", ar: "قصتنا" },
  "about.text": { en: "The journey began with one goal: to bring the warmth and comfort of a bakery-fresh croissant and specialty coffee into every moment of your day. At 4Beans, we believe every cup tells a story — crafted with passion, served with love.", ar: "بدأت الرحلة بهدف واحد: أن نجلب دفء وراحة الكرواسان الطازج والقهوة المختصة إلى كل لحظة في يومك. في 4Beans، نؤمن أن كل فنجان يروي قصة — محضّر بشغف، يُقدَّم بحب." },
  "about.quality": { en: "Premium Quality", ar: "جودة عالية" },
  "about.fresh": { en: "Always Fresh", ar: "طازج دائماً" },
  "about.specialty": { en: "Specialty Coffee", ar: "قهوة مختصة" },
  "menu.title": { en: "Our Menu", ar: "قائمتنا" },
  "menu.hot": { en: "Hot Drinks", ar: "مشروبات ساخنة" },
  "menu.cold": { en: "Cold Drinks", ar: "مشروبات باردة" },
  "menu.desserts": { en: "Desserts", ar: "حلويات" },
  "gallery.title": { en: "Gallery", ar: "المعرض" },
  "testimonials.title": { en: "What Our Customers Say", ar: "ماذا يقول عملاؤنا" },
  "location.title": { en: "Find Us", ar: "موقعنا" },
  "location.hours": { en: "Opening Hours", ar: "ساعات العمل" },
  "location.everyday": { en: "Every Day", ar: "كل يوم" },
  "contact.title": { en: "Get in Touch", ar: "تواصل معنا" },
  "contact.name": { en: "Name", ar: "الاسم" },
  "contact.phone": { en: "Phone", ar: "الهاتف" },
  "contact.message": { en: "Message", ar: "الرسالة" },
  "contact.send": { en: "Send Message", ar: "إرسال" },
  "footer.rights": { en: "All rights reserved.", ar: "جميع الحقوق محفوظة." },
  "featured.title": { en: "Featured", ar: "المميز" },
  "featured.bundle": { en: "New Bundle Deal", ar: "عرض الباقة الجديدة" },
  "featured.discount": { en: "10% Off Takeaway Coffee", ar: "خصم 10% على القهوة للاستلام" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("en");

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));

  const t = (key: string) => translations[key]?.[lang] || key;

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [dir, lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
