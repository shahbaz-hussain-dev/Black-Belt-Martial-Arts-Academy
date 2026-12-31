// Site-wide content. Values marked TODO are dummy data from the PRD
// and must be replaced when the client supplies real details.

export const siteConfig = {
  name: "Universal Martial Arts & Fitness Center",
  // Set NEXT_PUBLIC_SITE_URL once the domain is decided (TBD by client).
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Set NEXT_PUBLIC_GA_MEASUREMENT_ID to enable Google Analytics (G-XXXXXXX).
  analyticsId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "",
  locations: ["Islamabad", "Rawalpindi"],
  // Set NEXT_PUBLIC_WHATSAPP_NUMBER in .env.local (digits only, with country code).
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "923001234567", // TODO
  whatsappMessage: "Hi, I want to know more about martial arts classes",
  phoneDisplay: "+92 300 1234567", // TODO
  email: "academy@example.com", // TODO
  address: "Address to be confirmed", // TODO
  operatingHours: "Mon-Sat, 4:00 PM - 9:00 PM", // TODO
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Schedule", href: "/schedule" },
    { label: "FAQ", href: "/faq" },
    { label: "About", href: "/about" },
  ],
} as const;
