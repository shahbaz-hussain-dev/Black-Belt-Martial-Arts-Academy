"use client";

import Link from "next/link";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="bg-primary-black text-white">
      <Container className="grid auto-rows-fr gap-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <p className="font-heading text-lg font-bold text-primary-gold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-neutral-lightGray">
            Training in {siteConfig.locations.join(" & ")}
          </p>
        </div>

        <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="mb-4 text-base font-bold text-primary-gold">Quick Links</h2>
          <ul className="flex flex-col gap-3">
            {siteConfig.navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-neutral-lightGray hover:text-primary-gold transition-colors duration-200 flex items-center gap-2">
                  <span className="text-primary-gold">›</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="mb-4 text-base font-bold text-primary-gold">Contact Info</h2>
          <div className="space-y-4 text-sm">
            <div>
              <div className="flex items-start gap-3 text-neutral-lightGray">
                <FaMapMarkerAlt className="text-primary-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white mb-1">Address</p>
                  <p>{siteConfig.address}</p>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-start gap-3 text-neutral-lightGray">
                <FaClock className="text-primary-gold mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-white mb-1">Hours</p>
                  <p>{siteConfig.operatingHours}</p>
                </div>
              </div>
            </div>
            <div>
              <a
                href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-neutral-lightGray hover:text-primary-gold transition-colors duration-200"
              >
                <FaPhone className="text-primary-gold flex-shrink-0" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
            <div>
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-3 text-neutral-lightGray hover:text-primary-gold transition-colors duration-200">
                <FaEnvelope className="text-primary-gold flex-shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-6">
          <h2 className="mb-4 text-base font-bold text-primary-gold">Follow Us</h2>
          <p className="text-sm text-neutral-lightGray mb-6">Connect with us on social media</p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-gold/20 hover:bg-primary-gold rounded-full flex items-center justify-center text-primary-gold hover:text-primary-black transition-all duration-300"
              aria-label="Facebook"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-gold/20 hover:bg-primary-gold rounded-full flex items-center justify-center text-primary-gold hover:text-primary-black transition-all duration-300"
              aria-label="Instagram"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-primary-gold/20 hover:bg-primary-gold rounded-full flex items-center justify-center text-primary-gold hover:text-primary-black transition-all duration-300"
              aria-label="YouTube"
            >
              <FaYoutube size={18} />
            </a>
          </div>
        </div>
      </Container>

      <div className="border-t border-neutral-darkGray py-8">
        <Container className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-neutral-lightGray">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </div>
          <div className="flex gap-6 text-xs">
            <Link href="/privacy" className="text-neutral-lightGray hover:text-primary-gold transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-neutral-lightGray hover:text-primary-gold transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
