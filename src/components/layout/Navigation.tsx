"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site.config";

type NavigationProps = {
  orientation?: "horizontal" | "vertical";
  onNavigate?: () => void;
};

export default function Navigation({
  orientation = "horizontal",
  onNavigate,
}: NavigationProps) {
  const pathname = usePathname();
  const listClass =
    orientation === "horizontal"
      ? "flex items-center gap-6"
      : "flex flex-col gap-2";

  return (
    <nav aria-label="Main">
      <ul className={listClass}>
        {siteConfig.navLinks.map(({ label, href }) => {
          const isActive = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-12 items-center px-2 pb-2 text-base font-semibold text-white transition-colors duration-200 ${
                  isActive ? "border-b-2 border-primary-gold" : "border-b-2 border-transparent hover:text-primary-gold"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
