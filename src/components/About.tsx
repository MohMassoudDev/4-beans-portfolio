import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import pouringImg from "@/assets/pouring.jpg";
import { Coffee, Leaf, Star } from "lucide-react";

const About = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Star, label: t("about.quality") },
    { icon: Leaf, label: t("about.fresh") },
    { icon: Coffee, label: t("about.specialty") },
  ];

  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-narrow">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection>
            <div className="relative">
              <img
                src={pouringImg}
                alt="4Beans Coffee Pouring"
                className="w-full rounded-2xl shadow-2xl object-cover aspect-[3/4]"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-display text-xs font-bold">
                EST<br />2025
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-accent tracking-[0.2em] text-sm uppercase mb-3 font-medium">
              {t("hero.tagline")}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-6">
              {t("about.title")}
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              {t("about.text")}
            </p>

            <div className="flex flex-wrap gap-6">
              {values.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 bg-card rounded-xl px-5 py-3">
                  <Icon size={20} className="text-accent" />
                  <span className="text-sm font-medium text-foreground">{label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
