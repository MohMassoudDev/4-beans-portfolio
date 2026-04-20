import { useLanguage } from "@/contexts/LanguageContext";
import AnimatedSection from "./AnimatedSection";
import img1 from "@/assets/drinks.jpg";
import img2 from "@/assets/pouring.jpg";
import img3 from "@/assets/croissant.jpg";
import img4 from "@/assets/ambiance.jpg";

const images = [img1, img2, img3, img4];

const Gallery = () => {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="section-padding bg-card">
      <div className="container-narrow">
        <AnimatedSection className="text-center mb-12">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground">
            {t("gallery.title")}
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {images.map((src, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="overflow-hidden rounded-xl group">
                <img
                  src={src}
                  alt={`4Beans Gallery ${i + 1}`}
                  className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
