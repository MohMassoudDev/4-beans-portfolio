import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: { en: "Ahmed M.", ar: "أحمد م." },
    text: { en: "Best coffee in town! The croissants are divine. My family's favorite spot.", ar: "أفضل قهوة في المدينة! الكرواسون رائع. المكان المفضل لعائلتي." },
  },
  {
    name: { en: "Sara K.", ar: "سارة ك." },
    text: { en: "The matcha latte is perfect. Love the cozy atmosphere and friendly staff.", ar: "ماتشا لاتيه مثالي. أحب الأجواء المريحة والموظفين الودودين." },
  },
  {
    name: { en: "Omar H.", ar: "عمر ح." },
    text: { en: "No wrong orders, just different kinds of right — that's so true! Everything is amazing.", ar: "لا طلبات خاطئة، فقط أنواع مختلفة من الصواب — هذا صحيح! كل شيء رائع." },
  },
];

const Testimonials = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            {t("testimonials.title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-card rounded-xl p-6 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                  "{item.text[lang]}"
                </p>
                <p className="mt-4 font-display font-semibold text-foreground">
                  {item.name[lang]}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
