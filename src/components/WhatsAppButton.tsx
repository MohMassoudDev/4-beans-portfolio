import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/1234567890"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-4 sm:right-6 z-40 p-3.5 bg-[#25D366] text-[#fff] rounded-full shadow-lg hover:scale-110 transition-transform"
    aria-label="WhatsApp"
  >
    <MessageCircle size={24} />
  </a>
);

export default WhatsAppButton;
