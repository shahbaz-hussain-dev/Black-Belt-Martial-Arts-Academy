import { siteConfig } from "@/config/site.config";

export function getWhatsAppLink(message: string = siteConfig.whatsappMessage): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
