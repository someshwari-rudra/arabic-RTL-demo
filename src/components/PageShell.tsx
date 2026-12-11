"use client";

import React, { useEffect, useState } from "react";
import { dictionary, Locale } from "@/lib/dictionary";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { HowItWorks } from "./HowItWorks";
import { EnquirySection } from "./EnquirySection";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

interface PageShellProps {
  initialLocale?: Locale;
}

export function PageShell({ initialLocale = "ar" }: PageShellProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  // Respect ?lang=en if present on initial load without synchronous setState in effect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "en" || paramLang === "ar") {
      queueMicrotask(() => setLocale(paramLang));
    }
  }, []);

  // Synchronize external DOM attributes (html lang/dir/title) with active locale
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = dictionary[locale].meta.title;
  }, [locale]);

  const handleSelectLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    const scrollY = window.scrollY;
    setLocale(nextLocale);
    setSelectedService(null);

    const url = new URL(window.location.href);
    if (nextLocale === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());

    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "instant" as ScrollBehavior });
    });
  };

  const content = dictionary[locale];

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="min-h-dvh flex flex-col">
      <Header
        locale={locale}
        content={content}
        onSelectLocale={handleSelectLocale}
      />

      <main className="flex-1">
        <Hero locale={locale} content={content} />
        <Services
          locale={locale}
          content={content}
          onSelectServiceForEnquiry={(title) => setSelectedService(title)}
        />
        <HowItWorks locale={locale} content={content} />
        <EnquirySection
          locale={locale}
          content={content}
          selectedService={selectedService}
          onClearService={() => setSelectedService(null)}
        />
      </main>

      <Footer locale={locale} content={content} />
      <WhatsAppButton content={content} />
    </div>
  );
}
