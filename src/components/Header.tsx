"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Locale, SiteContent } from "@/lib/dictionary";
import { BrandMark } from "./BrandMark";

interface HeaderProps {
  locale: Locale;
  content: SiteContent;
  onSelectLocale: (next: Locale) => void;
}

export function Header({ locale, content, onSelectLocale }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#home", label: content.nav.home },
    { href: "#services", label: content.nav.services },
    { href: "#how-it-works", label: content.nav.howItWorks },
    { href: "#contact", label: content.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const segmentedSwitch = (
    <div
      role="group"
      aria-label={content.nav.switchAriaLabel}
      className="inline-flex items-center p-1 rounded-[var(--radius-control)] bg-[var(--color-paper-2)] border border-[var(--color-rule)]"
    >
      <button
        type="button"
        onClick={() => onSelectLocale("ar")}
        aria-pressed={locale === "ar"}
        className={`px-2.5 py-1 min-h-[30px] rounded-[2px] text-[0.8125rem] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
          locale === "ar"
            ? "bg-[var(--color-paper)] text-[var(--color-primary)] shadow-[0_1px_2px_rgba(20,44,69,0.08)]"
            : "text-[var(--color-ink-2)] hover:text-[var(--color-primary)]"
        }`}
      >
        العربية
      </button>
      <button
        type="button"
        onClick={() => onSelectLocale("en")}
        aria-pressed={locale === "en"}
        dir="ltr"
        style={{ fontFamily: "var(--font-en)" }}
        className={`px-2.5 py-1 min-h-[30px] rounded-[2px] text-[0.8125rem] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
          locale === "en"
            ? "bg-[var(--color-paper)] text-[var(--color-primary)] shadow-[0_1px_2px_rgba(20,44,69,0.08)]"
            : "text-[var(--color-ink-2)] hover:text-[var(--color-primary)]"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <header
      className="hero-nav sticky top-0 w-full border-b border-[var(--color-rule)] backdrop-blur-md"
      style={{
        zIndex: "var(--z-sticky-nav)",
        backgroundColor: "rgb(247 250 245 / 95%)",
      }}
    >
      <div className="container-editorial flex h-[74px] items-center justify-between gap-4">
        <a
          href="#home"
          aria-label={content.brand.name}
          className="inline-flex items-center rounded-[var(--radius-sharp)] py-1"
        >
          <BrandMark variant="dark" />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label={locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"}
          className="hidden lg:flex items-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9375rem] font-medium text-[var(--color-ink-2)] hover:text-[var(--color-primary)] transition-colors duration-150 whitespace-nowrap py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          {segmentedSwitch}

          <a
            href="#contact"
            className="hero-nav-cta inline-flex items-center justify-center min-h-[40px] px-4 rounded-[var(--radius-control)] border text-[var(--color-primary-ink)] text-[0.875rem] font-medium transition-colors duration-150 whitespace-nowrap"
          >
            {content.nav.enquiryCta}
          </a>
        </div>

        {/* Mobile actions: compact single toggle on <640px so 320px phones never clip */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden sm:inline-flex">{segmentedSwitch}</div>

          <button
            type="button"
            onClick={() => onSelectLocale(locale === "ar" ? "en" : "ar")}
            aria-label={content.nav.switchAriaLabel}
            dir={locale === "ar" ? "ltr" : "rtl"}
            className="inline-flex sm:hidden items-center justify-center min-h-[38px] px-2.5 rounded-[var(--radius-control)] border border-[var(--color-rule)] bg-[var(--color-paper-2)] text-[0.8125rem] font-medium text-[var(--color-primary)] hover:bg-[var(--color-paper-3)] cursor-pointer whitespace-nowrap"
          >
            {locale === "ar" ? "EN" : "العربية"}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu
            }
            className="inline-flex items-center justify-center w-[38px] h-[38px] sm:w-10 sm:h-10 rounded-[var(--radius-control)] border border-[var(--color-rule)] text-[var(--color-primary)] hover:bg-[var(--color-paper-2)] cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[var(--color-rule)] bg-[var(--color-paper)]"
        >
          <nav
            aria-label={locale === "ar" ? "قائمة الهاتف" : "Mobile navigation"}
            className="container-editorial py-5 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3 px-2.5 text-base font-medium text-[var(--color-ink)] hover:text-[var(--color-primary)] hover:bg-[var(--color-paper-2)] rounded-[var(--radius-control)] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[var(--color-rule)]">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="btn-primary w-full justify-center"
              >
                {content.nav.enquiryCta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
