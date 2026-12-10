import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppLink } from "@/utils/whatsapp";

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-white shadow-lg transition-transform duration-normal hover:scale-110"
    >
      <FaWhatsapp size={28} aria-hidden="true" />
    </a>
  );
}
