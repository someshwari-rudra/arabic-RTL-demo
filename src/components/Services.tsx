"use client";

import React from "react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { Locale, SiteContent } from "@/lib/dictionary";

interface ServicesProps {
  locale: Locale;
  content: SiteContent;
  onSelectServiceForEnquiry: (serviceTitle: string) => void;
}

const SERVICE_IMAGES = [
  "/images/fragment-of-160-front-street-west-toronto-1920.jpg",
  "/images/service-corporate.jpg",
  "/images/services-advisory.jpg",
] as const;

export function Services({
  locale,
  content,
  onSelectServiceForEnquiry,
}: ServicesProps) {
  const isRtl = locale === "ar";
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const handleEnquireClick = (title: string) => {
    onSelectServiceForEnquiry(title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      className="py-16 md:py-24 lg:py-28 bg-[var(--color-paper)] border-b border-[var(--color-rule)]"
    >
      <div className="container-editorial">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 lg:mb-14 items-end">
          <div className="lg:col-span-6">
            <div
              className="w-14 h-[2px] bg-[var(--color-accent)] mb-4"
              aria-hidden="true"
            />
            <h2
              className={`font-semibold text-[var(--color-primary)] ${
                isRtl
                  ? "text-[1.875rem] sm:text-[2.25rem] lg:text-[2.625rem]"
                  : "text-[1.875rem] sm:text-[2.25rem] lg:text-[2.75rem] tracking-[-0.025em] leading-[1.1]"
              }`}
            >
              {content.services.heading}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[1rem] md:text-[1.0625rem] text-[var(--color-ink-2)] max-w-[50ch]">
              {content.services.intro}
            </p>
          </div>
        </div>

        {/* 3-Card Notched Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {content.services.items.map((service, index) => {
            const imgSrc =
              SERVICE_IMAGES[index % SERVICE_IMAGES.length];

            return (
              <article
                key={service.id}
                onClick={() => handleEnquireClick(service.title)}
                className="group flex flex-col cursor-pointer"
              >
                {/* Rounded image with top centered pill and bottom-end notched arrow button */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[var(--color-paper-2)] border border-[var(--color-rule)]">
                  <img
                    src={imgSrc}
                    alt={service.title}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Top centered pill badge */}
                  {service.tag && (
                    <span className="absolute top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[var(--color-primary)]/80 backdrop-blur-md text-[var(--color-paper)] text-[0.75rem] font-medium tracking-wider">
                      {service.tag}
                    </span>
                  )}

                  {/* Concave notched corner cutout + circular action button */}
                  <div className="absolute bottom-0 end-0 w-[68px] h-[68px] bg-[var(--color-paper)] ltr:rounded-tl-[26px] rtl:rounded-tr-[26px] flex items-end justify-end">
                    {/* Concave outer fillet: top edge */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="absolute -top-[19px] end-0 w-[20px] h-[20px] text-[var(--color-paper)] ltr:rotate-0 rtl:-scale-x-100 pointer-events-none"
                    >
                      <path
                        d="M20 0V20H0C11.0457 20 20 11.0457 20 0Z"
                        fill="currentColor"
                      />
                    </svg>
                    {/* Concave outer fillet: side edge */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="absolute bottom-0 ltr:-left-[19px] rtl:-right-[19px] w-[20px] h-[20px] text-[var(--color-paper)] ltr:rotate-0 rtl:-scale-x-100 pointer-events-none"
                    >
                      <path
                        d="M20 0V20H0C11.0457 20 20 11.0457 20 0Z"
                        fill="currentColor"
                      />
                    </svg>

                    <button
                      type="button"
                      aria-label={`${service.cta} — ${service.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEnquireClick(service.title);
                      }}
                      className="w-[54px] h-[54px] rounded-full bg-[var(--color-paper-2)] border border-[var(--color-rule)] text-[var(--color-primary)] flex items-center justify-center transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-primary-ink)] group-hover:border-[var(--color-primary)] cursor-pointer"
                    >
                      <CornerArrow
                        className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>

                {/* Card copy */}
                <div className="pt-5 flex-1 flex flex-col justify-between text-start">
                  <div>
                    <h3
                      className={`text-[1.3125rem] font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors duration-150 ${
                        isRtl ? "" : "tracking-[-0.02em]"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[0.95rem] leading-[1.6] text-[var(--color-ink-2)]">
                      {service.description}
                    </p>
                  </div>

                  {/* Pill tags */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.map((tag) => (
                      <span
                        key={tag}
                        className={`px-3 py-1 rounded-full text-[0.75rem] font-medium bg-[var(--color-paper-2)] border border-[var(--color-rule)] text-[var(--color-ink-2)] ${
                          isRtl ? "" : "uppercase tracking-[0.04em]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
