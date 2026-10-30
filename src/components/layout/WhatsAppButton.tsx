import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/config/site.config";

export default function WhatsAppButton() {
  const href = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappMessage,
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white shadow-lg transition-transform duration-normal hover:scale-110"
    >
      <FaWhatsapp size={28} aria-hidden="true" />
    </a>
  );
}
