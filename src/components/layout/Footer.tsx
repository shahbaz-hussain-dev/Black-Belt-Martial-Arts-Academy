import Link from "next/link";
import { FaPhone } from "react-icons/fa";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="bg-primary-black text-white">
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <div>
          <p className="font-heading text-lg font-bold text-primary-gold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-neutral-lightGray">
            Training in {siteConfig.locations.join(" & ")}
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-base font-semibold">Quick Links</h2>
          <ul className="flex flex-col gap-1">
            {siteConfig.navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="inline-flex min-h-12 items-center hover:text-primary-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-sm text-neutral-lightGray">
          <h2 className="mb-3 text-base font-semibold text-white">Contact</h2>
          <p>{siteConfig.address}</p>
          <p className="mt-2">Hours: {siteConfig.operatingHours}</p>
          <a
            href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
            className="mt-2 inline-flex min-h-12 items-center gap-2 hover:text-primary-gold"
          >
            <FaPhone aria-hidden="true" />
            {siteConfig.phoneDisplay}
          </a>
          <a href={`mailto:${siteConfig.email}`} className="block hover:text-primary-gold">
            {siteConfig.email}
          </a>
          <Link href="/contact" className="mt-2 inline-flex min-h-12 items-center hover:text-primary-gold">
            Send us a message
          </Link>
        </div>
      </Container>

      <div className="border-t border-neutral-darkGray py-4 text-center text-xs text-neutral-lightGray">
        &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
