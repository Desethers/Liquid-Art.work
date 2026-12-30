"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import ContactModal from "@/components/ContactModal";
import LandingMobileMenu from "@/components/landing/LandingMobileMenu";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/app-url";

export const openContact = () => window.dispatchEvent(new Event("open-contact-modal"));

/** Opens the same modal with the email already filled in (from an email field CTA). */
export const openContactWithEmail = (email: string) =>
  window.dispatchEvent(new CustomEvent("open-contact-modal", { detail: { email } }));

const COPY = {
  en: {
    home: "/",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "About", href: "/about" },
    ],
    login: "Sign in",
    cta: "Start free trial",
    menu: "Menu",
  },
  fr: {
    home: "/fr",
    links: [
      { label: "Tarifs", href: "/fr/pricing" },
      { label: "À propos", href: "/fr/about" },
    ],
    login: "Se connecter",
    cta: "Essai gratuit",
    menu: "Menu",
  },
} as const;

/**
 * The site's header, flat: the app's logo, Pricing and About, sign-in and
 * the trial button. Its border only shows once the page has scrolled.
 * It also mounts the contact modal that `openContact` opens.
 */
export default function LandingNav({ lang = "en" }: { lang?: "en" | "fr" }) {
  const t = COPY[lang];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 border-b-[0.5px] bg-white px-4 pb-2 pt-3 transition-[border-color] duration-200 md:px-6 ${
          scrolled ? "border-[#E8E8E6]" : "border-transparent"
        }`}
      >
        <div className="relative mx-auto flex h-9 w-full max-w-7xl items-center justify-between">
          <a href={t.home} className="transition-opacity duration-200 hover:opacity-80">
            {/* The app's own logo (liquid-artwork-app/public/liquid-artwork.png). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/app/wordmark.png"
              alt="Liquid Artworks"
              width={1125}
              height={625}
              className="h-8 w-auto md:h-9"
            />
          </a>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex">
            {t.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-[#858581] transition-colors duration-200 hover:text-[#111110]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-5 max-md:hidden">
            <a
              href={LOGIN_URL}
              className="text-sm text-[#858581] transition-colors duration-200 hover:text-[#111110]"
            >
              {t.login}
            </a>
            <Button size="sm" href={SIGNUP_URL} className="shrink-0 !px-3 !py-[7px] !text-[12px]">
              {t.cta}
            </Button>
          </div>
          <LandingMobileMenu
            groups={[]}
            links={[...t.links, { label: t.login, href: LOGIN_URL }]}
            cta={t.cta}
            label={t.menu}
          />
        </div>
      </header>

      <ContactModal />
    </>
  );
}
