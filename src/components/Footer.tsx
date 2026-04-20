import { useLanguage } from "@/contexts/LanguageContext";
import { Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo.jpg";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground py-12 px-4">
      <div className="container-narrow flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="4Beans" className="h-10 w-10 rounded-full" />
          <span className="font-display text-xl font-bold">4Beans</span>
        </div>

        <p className="text-sm text-primary-foreground/60">
          © 2026 4Beans. {t("footer.rights")}
        </p>

        <div className="flex gap-4">
          <a href="https://www.instagram.com/4.beans/" className="hover:opacity-70 transition-opacity" aria-label="Instagram">
            <Instagram size={20} />
          </a>
          <a href="https://www.facebook.com/people/4-beans/61570920372097/" className="hover:opacity-70 transition-opacity" aria-label="Facebook">
            <Facebook size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
