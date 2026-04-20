import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import bundleImg from "@/assets/bundle.jpg";
import coffeeTimeImg from "@/assets/coffeetime.jpg";

const Featured = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            {t("featured.title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src={bundleImg}
                alt={t("featured.bundle")}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-primary-foreground">
                  {t("featured.bundle")}
                </h3>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative group overflow-hidden rounded-2xl">
              <img
                src={coffeeTimeImg}
                alt={t("featured.discount")}
                className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-6">
                <h3 className="font-display text-2xl font-bold text-primary-foreground">
                  {t("featured.discount")}
                </h3>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Featured;
