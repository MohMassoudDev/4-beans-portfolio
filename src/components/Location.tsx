import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import { Clock, MapPin } from "lucide-react";

const Location = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-card">
      <div className="container-narrow">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            {t("location.title")}
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden shadow-lg h-80 md:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d486.34282120971613!2d31.627214636033628!3d30.15147808673067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14581d007964ad0f%3A0xf8bd25977406eed5!2s4%20beans!5e1!3m2!1sar!2seg!4v1776081434784!5m2!1sar!2seg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="4Beans Location"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-background rounded-xl p-5">
                <MapPin className="text-accent mt-1 shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {t("location.title")}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                     الشروق، محافظة القاهرة 4932002
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 bg-background rounded-xl p-5">
                <Clock className="text-accent mt-1 shrink-0" size={22} />
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {t("location.hours")}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {t("location.everyday")}: 7:30 AM — 2:00 AM
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Location;
