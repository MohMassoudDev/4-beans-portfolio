import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  name: { en: string; ar: string };
  desc: { en: string; ar: string };
  price: string;
}

const menuData: Record<string, MenuItem[]> = {
  hot: [
    { name: { en: "Espresso", ar: "إسبريسو" }, desc: { en: "Rich & bold single shot", ar: "شوت غني وقوي" }, price: "45 L.E" },
    { name: { en: "Cappuccino", ar: "كابتشينو" }, desc: { en: "Espresso with steamed milk foam", ar: "إسبريسو مع رغوة حليب" }, price: "75 L.E" },
    { name: { en: "Latte", ar: "لاتيه" }, desc: { en: "Smooth espresso with creamy milk", ar: "إسبريسو ناعم مع حليب كريمي" }, price: "80 L.E" },
    { name: { en: "Mocha", ar: "موكا" }, desc: { en: "Chocolate meets espresso", ar: "شوكولاتة مع إسبريسو" }, price: "90 L.E" },
    { name: { en: "Hot Chocolate", ar: "شوكولاتة ساخنة" }, desc: { en: "Rich Belgian chocolate", ar: "شوكولاتة بلجيكية غنية" }, price: "85 L.E" },
  ],
  cold: [
    { name: { en: "Iced Latte", ar: "لاتيه مثلج" }, desc: { en: "Chilled espresso with cold milk", ar: "إسبريسو بارد مع حليب" }, price: "90 L.E" },
    { name: { en: "Iced Americano", ar: "أمريكانو مثلج" }, desc: { en: "Bold espresso over ice", ar: "إسبريسو قوي مع ثلج" }, price: "70 L.E" },
    { name: { en: "Matcha Latte", ar: "ماتشا لاتيه" }, desc: { en: "Premium Japanese matcha", ar: "ماتشا يابانية فاخرة" }, price: "95 L.E" },
    { name: { en: "Caramel Frappé", ar: "فرابيه كراميل" }, desc: { en: "Blended caramel coffee", ar: "قهوة كراميل مخفوقة" }, price: "100 L.E" },
  ],
  desserts: [
    { name: { en: "Croissant", ar: "كرواسون" }, desc: { en: "Buttery, fresh, flaky, golden", ar: "زبدة، طازج، هش، ذهبي" }, price: "60 L.E" },
    { name: { en: "Cheesecake", ar: "تشيز كيك" }, desc: { en: "Creamy New York style", ar: "كريمي على الطريقة النيويوركية" }, price: "95 L.E" },
    { name: { en: "Chocolate Rocher Cake", ar: "كيك روشيه" }, desc: { en: "Rich chocolate & hazelnut", ar: "شوكولاتة غنية وبندق" }, price: "110 L.E" },
    { name: { en: "Molten Chocolate Cake", ar: "كيك شوكولاتة" }, desc: { en: "Warm flowing chocolate center", ar: "قلب شوكولاتة ذائب" }, price: "100 L.E" },
  ],
};

const MenuSection = () => {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState<string>("hot");

  const tabs = [
    { key: "hot", label: t("menu.hot") },
    { key: "cold", label: t("menu.cold") },
    { key: "desserts", label: t("menu.desserts") },
  ];

  return (
    <section id="menu" className="section-padding bg-card">
      <div className="container-narrow">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            {t("menu.title")}
          </h2>
        </AnimatedSection>

        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                active === tab.key
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-secondary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {menuData[active].map((item, idx) => (
              <motion.div
                key={item.name.en}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-background rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                      {item.name[lang]}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc[lang]}</p>
                  </div>
                  <span className="text-accent font-bold text-sm whitespace-nowrap">{item.price}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
