"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, PackageSearch, X } from "lucide-react";
import Logo from "../common/Logo";
import { buttonClass } from "../site/ui";
import {
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
} from "@/lib/site-content";

const navItems = [
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/#process" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

const Header: React.FC = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation and lock body scroll while it is open.
  useEffect(() => setMenuOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    !href.includes("#") &&
    (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
    <header
      className={`sticky top-0 z-[100] w-full border-b transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-line bg-white/90 backdrop-blur-md"
          : "border-transparent bg-white"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="Cargo Pulse home"
          className="shrink-0"
        >
          <Logo tone="onLight" asLink={false} className="h-11 sm:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-[15px] transition-colors ${
                    isActive(item.href)
                      ? "font-medium text-ink"
                      : "text-mute hover:bg-canvas hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/tracking"
            className={buttonClass(
              "ghost",
              "md",
              pathname === "/tracking" ? "bg-canvas" : "",
            )}
          >
            <PackageSearch className="h-4 w-4" aria-hidden />
            Track
          </Link>
          <Link href="/contact" className={buttonClass("primary", "md")}>
            Get a quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-canvas lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Mobile menu — rendered outside <header>: the header's backdrop-blur
          (backdrop-filter) would otherwise become the containing block for
          this fixed element and collapse it to zero height. */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[72px] z-[99] overflow-y-auto bg-white transition-[opacity,visibility] duration-200 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex min-h-full flex-col px-5 pb-8 pt-4 sm:px-8"
        >
          <ul className="divide-y divide-line border-b border-line">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-xl font-medium tracking-tight text-ink"
                >
                  {item.label}
                  <ArrowRight className="h-5 w-5 text-faint" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className={buttonClass("primary", "lg")}
            >
              Get a quote
            </Link>
            <Link
              href="/tracking"
              onClick={() => setMenuOpen(false)}
              className={buttonClass("secondary", "lg")}
            >
              <PackageSearch className="h-4 w-4" aria-hidden />
              Track a shipment
            </Link>
          </div>
          <div className="mt-auto space-y-1 pt-10 text-sm text-mute">
            <a href={`mailto:${SITE_EMAIL}`} className="block hover:text-ink">
              {SITE_EMAIL}
            </a>
            <a href={SITE_PHONE_HREF} className="block hover:text-ink">
              {SITE_PHONE_DISPLAY}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
