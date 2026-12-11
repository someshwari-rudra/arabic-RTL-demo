import React from "react";
import { Locale, SiteContent } from "@/lib/dictionary";
import { BrandMark } from "./BrandMark";

interface FooterProps {
  locale: Locale;
  content: SiteContent;
}

export function Footer({ locale, content }: FooterProps) {
  const navLinks = [
    { href: "#home", label: content.nav.home },
    { href: "#services", label: content.nav.services },
    { href: "#how-it-works", label: content.nav.howItWorks },
    { href: "#contact", label: content.nav.contact },
  ];

  return (
    <footer className="mt-auto bg-[var(--color-primary)] text-[var(--color-primary-ink)]">
      <div className="container-editorial py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label={content.brand.name}
              className="inline-flex items-center rounded-[var(--radius-sharp)]"
            >
              <BrandMark variant="light" />
            </a>
            <p className="mt-4 text-[0.9375rem] text-white/80 max-w-[38ch]">
              {content.footer.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[0.9375rem] font-semibold text-white mb-3.5">
              {content.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.9375rem] text-white/80 hover:text-white transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Fictional contact details */}
          <div className="md:col-span-4">
            <h3 className="text-[0.9375rem] font-semibold text-white mb-3.5">
              {content.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-[0.9375rem] text-white/80">
              <li>
                <a
                  href={`tel:${content.contact.phoneValue.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors duration-150 tabular-nums"
                >
                  {content.contact.phoneValue}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${content.contact.emailValue}`}
                  dir="ltr"
                  className="inline-block hover:text-white transition-colors duration-150 break-all"
                >
                  {content.contact.emailValue}
                </a>
              </li>
              <li>{content.contact.addressValue}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar: copyright & Wikimedia credit */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[0.8125rem] text-white/70">
          <p>{content.footer.copyright}</p>
          <p data-credits="true">
            {content.footer.photoCreditLabel}{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Fragment_of_160_Front_Street_West,_Toronto.jpg"
              target="_blank"
              rel="noopener noreferrer"
              dir={locale === "ar" ? "ltr" : undefined}
              className="underline underline-offset-2 hover:text-white transition-colors duration-150"
            >
              Maksim Sokolov (CC BY-SA 4.0)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
