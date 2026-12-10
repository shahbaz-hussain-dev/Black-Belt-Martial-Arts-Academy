import Script from "next/script";
import { siteConfig } from "@/config/site.config";

const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;

// Loads GA4 only when a valid measurement ID is configured. The ID is checked before it is
// placed into the inline script.
export default function AnalyticsScripts() {
  const id = siteConfig.analyticsId;
  if (!GA_ID_PATTERN.test(id)) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');`}
      </Script>
    </>
  );
}
