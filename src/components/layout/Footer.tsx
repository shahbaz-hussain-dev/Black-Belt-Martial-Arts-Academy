import Link from "next/link";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Programs", href: "/programs" },
  { label: "Schedule", href: "/schedule" },
  { label: "About", href: "/about" },
];

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebook },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-primary-gold bg-[#101112] text-white">
      <Container>
        <div className="grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="mb-4 block text-xl font-bold leading-snug text-primary-gold">
              {siteConfig.name}
            </Link>
            <p className="mb-5 text-base leading-relaxed text-white/85">
              Empowering kids, teens, and adults with discipline, fitness, and self-defense across Islamabad &amp; Rawalpindi.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-gold/30 bg-white/5 text-primary-gold transition-colors hover:bg-primary-gold hover:text-black">
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
            <nav aria-label="Quick Links">
              <h2 className="mb-4 text-xl font-semibold text-primary-gold">Quick Links</h2>
              <ul className="space-y-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}><Link href={href} className="flex items-center gap-3 text-base text-white/85 hover:text-primary-gold"><span className="text-primary-gold" aria-hidden="true">›</span>{label}</Link></li>
                ))}
              </ul>
            </nav>
          <div>
            <h2 className="mb-4 text-xl font-semibold text-primary-gold">Contact Info</h2>
            <ul className="space-y-3 text-base text-white/85">
              <li className="flex items-start gap-3"><FaMapMarkerAlt className="mt-1 shrink-0 text-primary-gold" aria-hidden="true" /> Address: Islamabad &amp; Rawalpindi</li>
              <li className="flex items-start gap-3"><FaClock className="mt-1 shrink-0 text-primary-gold" aria-hidden="true" /> Hours: {siteConfig.operatingHours}</li>
              <li><a className="flex items-center gap-3 hover:text-primary-gold" href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}><FaPhoneAlt className="text-primary-gold" aria-hidden="true" />{siteConfig.phoneDisplay}</a></li>
              <li><a className="flex items-center gap-3 break-all hover:text-primary-gold" href={`mailto:${siteConfig.email}`}><FaEnvelope className="shrink-0 text-primary-gold" aria-hidden="true" />{siteConfig.email}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-xl font-semibold text-primary-gold">Start Training</h2>
            <p className="mb-5 text-base leading-relaxed text-white/85">Not sure which class fits you best? Try a session for free.</p>
            <FreeTrialButton className="rounded-lg" />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/70 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary-gold">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary-gold">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
