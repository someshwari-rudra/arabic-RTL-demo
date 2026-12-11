"use client";

import React from "react";
import Timeline, { type TimelineItem } from "@/components/ui/timeline";
import { Locale, SiteContent } from "@/lib/dictionary";

interface HowItWorksProps {
  locale: Locale;
  content: SiteContent;
}

export function HowItWorks({ locale, content }: HowItWorksProps) {
  const isRtl = locale === "ar";

  const items: TimelineItem[] = content.process.steps.map((step) => ({
    id: `step-${step.number}`,
    label: step.tag ?? step.number,
    title: step.title,
    description: step.description,
    highlights: step.highlights,
  }));

  return (
    <Timeline
      key={locale}
      id="how-it-works"
      title={content.process.heading}
      periodLabel={content.process.intro}
      items={items}
      dir={isRtl ? "rtl" : "ltr"}
      backgroundColor="var(--color-paper)"
      textColor="var(--color-primary)"
      mutedTextColor="var(--color-ink-2)"
      activeColor="var(--color-accent)"
      imageUrl="/images/services-advisory.jpg"
      imageAlt={
        isRtl
          ? "مستشاران يناقشان خطوات العمل وتغطيات التأمين في مكتب حديث"
          : "Advisors walking through the insurance advisory process in a sunlit office"
      }
      duration={1.2}
    />
  );
}
