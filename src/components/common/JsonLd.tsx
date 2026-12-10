import { siteConfig } from "@/config/site.config";

// Local business data for search engines. Built only from site.config values, never user input.
// The address is left out until the client confirms it, since a placeholder would be wrong.
// "<" is escaped so the JSON can never close the script tag early.
export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    telephone: siteConfig.phoneDisplay,
    email: siteConfig.email,
    areaServed: siteConfig.locations.map((location) => ({ "@type": "City", name: location })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
