"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale, SiteContent } from "@/lib/dictionary";

interface HeroProps {
  locale: Locale;
  content: SiteContent;
}

export function Hero({ locale, content }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const collage = useRef<HTMLDivElement>(null);
  const collageTrack = useRef<HTMLDivElement>(null);
  const isRtl = locale === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const collageImages = [
    ["https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=85", "Family insurance planning"],
    ["https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=700&q=85", "Healthcare support"],
    ["https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85", "Business protection"],
    ["https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=700&q=85", "Home protection"],
  ];

  useEffect(() => {
    const rootElement = root.current;
    const collageElement = collage.current;
    const trackElement = collageTrack.current;
    if (!rootElement || !collageElement || !trackElement) return;

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      const rootRect = rootElement.getBoundingClientRect();
      const travel = Math.max(rootElement.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rootRect.top / travel, 0), 1);
      const maxHorizontalTravel = Math.max(
        trackElement.scrollWidth - collageElement.clientWidth,
        0,
      );
      const horizontalOffset = isRtl
        ? (progress - 1) * maxHorizontalTravel
        : -progress * maxHorizontalTravel;
      collageElement.style.setProperty("--oh-x", `${horizontalOffset}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isRtl]);

  return (
    <section
      ref={root}
      id="home"
      className="oh"
      dir={isRtl ? "rtl" : "ltr"}
      aria-label={content.brand.name}
    >
      <div className="oh-stage">
        <div className="oh-copy">
          <h1>
            {isRtl ? content.hero.headline : "Protection for"}
            <em>{isRtl ? "ما يهمك أكثر." : "what matters most."}</em>
          </h1>
          <p>{content.hero.supporting}</p>
          <div className="oh-actions">
            <a className="oh-primary" href="#services">
              {content.hero.primaryCta}
              <DirectionalArrow aria-hidden="true" />
            </a>
            <a className="oh-secondary" href="#contact">
              <span className="oh-play" aria-hidden="true">
                <DirectionalArrow />
              </span>
              {content.hero.secondaryCta}
            </a>
          </div>
        </div>

        <div ref={collage} className="oh-collage" aria-label="Insurance coverage areas">
          <div ref={collageTrack} className="oh-collage-track">
            {collageImages.map(([image, label], index) => (
              <div
                key={label}
                className={`oh-collage-image oh-collage-image-${index + 1}`}
                role="img"
                aria-label={label}
                style={{ "--oh-collage-image": `url(${image})` } as CSSProperties}
              />
            ))}
          </div>
        </div>

        <div className="oh-scene" aria-hidden="true">
          <article className="oh-card left hidden lg:block">
            <span className="oh-icon">✓</span>
            <h3>{isRtl ? "رعاية قريبة دائماً." : "Care that stays close."}</h3>
            <p>{isRtl ? "إرشاد شخصي عندما تتغير ظروف الحياة." : "Personal guidance when life changes."}</p>
          </article>
          <article className="oh-card right hidden lg:block">
            <span className="oh-icon">✦</span>
            <h3>{isRtl ? "خطط تناسبك." : "Plans made for you."}</h3>
            <p>{isRtl ? "تغطية واضحة بلا تعقيد." : "Clear cover without the complexity."}</p>
          </article>
          <div className="oh-badge">
            <span>{isRtl ? "راحة بالك" : "YOUR PEACE\nOF MIND"}</span>
            <b>✦</b>
          </div>
        </div>
      </div>
    </section>
  );
}
