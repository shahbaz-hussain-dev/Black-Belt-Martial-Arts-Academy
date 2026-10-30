"use client";

import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui";
import Navigation from "./Navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 bg-primary-black text-white shadow-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          onClick={closeMenu}
          className="font-heading text-lg font-bold text-primary-gold"
        >
          {siteConfig.name}
        </Link>

        <div className="hidden md:block">
          <Navigation />
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex min-h-12 min-w-12 items-center justify-center rounded-md md:hidden"
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </Container>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-neutral-darkGray bg-primary-black px-4 py-4 md:hidden">
          <Navigation orientation="vertical" onNavigate={closeMenu} />
        </div>
      )}
    </header>
  );
}
