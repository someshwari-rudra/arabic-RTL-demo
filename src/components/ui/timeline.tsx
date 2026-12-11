// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

/* Inline stand-in for @gsap/react's useGSAP that cleanly reverts and
   rebuilds the gsap.context whenever dependencies (e.g. dir / RTL) change. */
function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    let userCleanup: (() => void) | void;
    const ctx = gsap.context(() => {
      userCleanup = callback();
    }, el ?? undefined);

    return () => {
      if (typeof userCleanup === "function") {
        userCleanup();
      }
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type TimelineItem = {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights?: string[];
  cta?: string;
};

type SplitTextInstance = InstanceType<typeof SplitText>;

export type TimelineProps = {
  id?: string;
  title?: string;
  periodLabel?: string;
  items?: TimelineItem[];
  dir?: "ltr" | "rtl";
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
  onItemAction?: (item: TimelineItem) => void;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);

  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;

  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
}

const DEFAULT_ITEMS: TimelineItem[] = [
  {
    id: "step-01",
    label: "01 · Discovery",
    title: "Share Your Requirements",
    description:
      "Start with a brief enquiry or direct call to outline your personal, family, or corporate protection goals.",
    highlights: ["Direct bilingual intake", "No obligation review"],
  },
];

export default function Timeline({
  id = "how-it-works",
  title = "How It Works",
  periodLabel = "",
  items = DEFAULT_ITEMS,
  dir = "ltr",
  textColor = "var(--color-primary, #142C45)",
  mutedTextColor = "var(--color-ink-2, #4A555E)",
  activeColor = "var(--color-accent, #267D78)",
  backgroundColor = "var(--color-paper, #FAFAF7)",
  imageUrl = "/images/services-advisory.jpg",
  imageAlt = "Advisors reviewing structured insurance coverage documents",
  duration,
  scrollDuration = 1.2,
  onItemAction,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isRtl = dir === "rtl";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const topItems = items.filter((_, idx) => idx % 2 === 0);
  const bottomItems = items.filter((_, idx) => idx % 2 === 1);

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  // Desktop (>= 768px) horizontal scroll-driven timeline via gsap.matchMedia
  useGSAP(
    () => {
      const section = sectionRef.current;
      const slider = wholeSliderRef.current;
      if (!section || !slider || items.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const slidePercent = isRtl ? 65 : -65;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "92% bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
          defaults: {
            ease: "none",
          },
        });

        tl.fromTo(slider, { xPercent: 0 }, { xPercent: slidePercent });

        if (reducedMotion) {
          gsap.set(".journey-line", { width: "98%" });
          items.forEach((item) => {
            gsap.set(`.jl-${item.id}`, { scaleY: 1 });
            gsap.set(`.jd-${item.id}`, { scale: 1 });
            gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: "transform" });
            gsap.set(`.description-${item.id}`, {
              opacity: 1,
              clearProps: "transform",
            });
          });
          return;
        }

        gsap.fromTo(
          ".journey-line",
          { width: "0%" },
          {
            width: "98%",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 25%",
              end: "92% bottom",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, {
            scaleY: 0,
            transformOrigin: "bottom bottom",
          });
          gsap.set(`.jd-${item.id}`, { scale: 0 });
          gsap.set(`.title-${item.id}`, { opacity: 1 });
          gsap.set(`.description-${item.id}`, { opacity: 1 });
        });

        const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
        const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

        // Use "lines" only so Arabic word order (BiDi) and cursive ligatures remain intact.
        items.forEach((item) => {
          titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
            type: "lines",
            mask: "lines",
          });

          descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
            type: "lines",
            mask: "lines",
          });
        });

        const count = items.length;
        items.forEach((item, index) => {
          const ratio = count > 1 ? index / (count - 1) : 0;
          const startPos = Math.round(6 + ratio * 59);
          const endPos = startPos + 20;

          const lineSelector = `.jl-${item.id}`;
          const dotSelector = `.jd-${item.id}`;
          const titleLines = titleSplits[item.id]?.lines || [];
          const descriptionLines = descriptionSplits[item.id]?.lines || [];

          const isTop = topItems.some((topItem) => topItem.id === item.id);
          if (!isTop) {
            gsap.set(lineSelector, { transformOrigin: "top top" });
          }

          const itemTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: `${startPos}% 30%`,
              end: `${endPos}% 50%`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          itemTl
            .to(lineSelector, {
              scaleY: 1,
              duration: normalizedDuration * 0.4,
            })
            .to(
              dotSelector,
              {
                scale: 1,
                duration: normalizedDuration * 0.4,
              },
              "<"
            )
            .fromTo(
              titleLines,
              { y: 100 },
              {
                y: 0,
                delay: -0.8 * normalizedDuration,
                duration: normalizedDuration,
                stagger: 0.02,
                ease: "power2.out",
              }
            )
            .fromTo(
              descriptionLines,
              { y: 100 },
              {
                y: 0,
                duration: normalizedDuration,
                stagger: 0.02,
                ease: "power2.out",
              },
              "<"
            );
        });

        const handleResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", handleResize);

        return () => {
          Object.values(titleSplits).forEach((split) => split?.revert?.());
          Object.values(descriptionSplits).forEach((split) => split?.revert?.());
          window.removeEventListener("resize", handleResize);
        };
      });

      return () => mm.revert();
    },
    {
      dependencies: [normalizedDuration, reducedMotion, isRtl, items],
      scope: sectionRef,
    }
  );

  const renderDesktopItemContent = (item: TimelineItem, isBottom: boolean) => (
    <div
      key={`${dir}-${item.id}`}
      className={`flex h-full w-full flex-col ${
        isBottom ? "justify-start pt-[2.4vw]" : "justify-end pb-[2.4vw]"
      } space-y-[0.45vw] text-start`}
    >
      <span
        style={{ color: mutedTextColor }}
        className="block text-[0.88vw] font-medium tracking-wide"
      >
        {item.label}
      </span>

      <h4
        key={`${dir}-title-${item.id}`}
        className={`title-${item.id} text-[1.65vw] font-semibold leading-[1.2] ${
          isRtl ? "" : "tracking-[-0.02em]"
        }`}
      >
        {item.title}
      </h4>

      <p
        key={`${dir}-desc-${item.id}`}
        className={`description-${item.id} w-[95%] text-[1vw] leading-[1.42]`}
        style={mutedTextStyle}
      >
        {item.description}
      </p>

      {item.highlights && item.highlights.length > 0 && (
        <ul className="space-y-[0.25vw] pt-[0.15vw]">
          {item.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-[0.4vw] text-[0.88vw] leading-[1.35]"
              style={mutedTextStyle}
            >
              <Check
                className="w-[0.85vw] h-[0.85vw] shrink-0 mt-[0.22vw]"
                style={{ color: activeColor }}
                aria-hidden="true"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      )}

      {item.cta && onItemAction && (
        <div className="pt-[0.2vw]">
          <button
            type="button"
            onClick={() => onItemAction(item)}
            className="group inline-flex items-center gap-1.5 text-[0.95vw] font-medium cursor-pointer hover:opacity-75 transition-opacity"
            style={{ color: textColor }}
          >
            <span>{item.cta}</span>
            <DirectionalArrow
              className="w-[0.95vw] h-[0.95vw] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      dir={dir}
      className="w-full relative border-b border-[var(--color-rule)] md:h-[220vw]"
      style={sectionStyle}
    >
      {/* Mobile-first vertical timeline (< 768px) */}
      <div className="md:hidden py-14 sm:py-16">
        <div className="container-editorial">
          <div
            className="w-14 h-[2px] mb-4"
            style={{ backgroundColor: activeColor }}
            aria-hidden="true"
          />
          <h2
            className={`text-[1.875rem] sm:text-[2.25rem] font-semibold leading-[1.15] ${
              isRtl ? "" : "tracking-[-0.025em]"
            }`}
          >
            {title}
          </h2>
          {periodLabel && (
            <p
              className="mt-3 text-[1rem] max-w-[48ch]"
              style={mutedTextStyle}
            >
              {periodLabel}
            </p>
          )}

          {/* Architectural framed image */}
          <div className="mt-7 bg-[var(--color-paper-2)] border border-[var(--color-rule)] rounded-[var(--radius-card)] p-2.5">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-sharp)] bg-[var(--color-paper-3)]">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="h-full w-full object-cover object-center block"
              />
            </div>
          </div>

          {/* Vertical milestone list */}
          <ol className="mt-10 relative border-s border-[var(--color-rule-strong)] ms-2 ps-6 space-y-8">
            {items.map((item) => (
              <li key={`mobile-${dir}-${item.id}`} className="relative text-start">
                {/* Dot centered exactly on the border-s spine */}
                <span
                  aria-hidden="true"
                  className="absolute -start-[29.5px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--color-paper)]"
                  style={activeStyle}
                />
                <span
                  className="block text-[0.8125rem] font-medium"
                  style={mutedTextStyle}
                >
                  {item.label}
                </span>
                <h3
                  className={`mt-1 text-[1.25rem] font-semibold leading-[1.25] ${
                    isRtl ? "" : "tracking-[-0.015em]"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className="mt-2 text-[0.9375rem] leading-[1.6]"
                  style={mutedTextStyle}
                >
                  {item.description}
                </p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-[0.875rem]"
                        style={mutedTextStyle}
                      >
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: activeColor }}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Desktop horizontal scroll-driven timeline (>= 768px) */}
      <div
        dir={dir}
        className="hidden md:flex h-screen w-full sticky top-0 pt-[74px] items-center overflow-hidden"
      >
        <div
          ref={wholeSliderRef}
          dir={dir}
          className="relative flex h-[min(78vh,44vw)] w-[245vw] items-center gap-[5vw] px-[5vw]"
        >
          {/* Architectural framed image anchor */}
          <div className="h-full w-[28vw] shrink-0 bg-[var(--color-paper-2)] border border-[var(--color-rule)] rounded-[var(--radius-card)] p-2.5 sm:p-3.5">
            <div className="h-full w-full overflow-hidden rounded-[var(--radius-sharp)] bg-[var(--color-paper-3)]">
              <img
                src={imageUrl}
                alt={imageAlt}
                draggable={false}
                className="h-full w-full object-cover object-center block"
                style={{
                  outline:
                    "1px solid color-mix(in oklch, var(--color-primary) 10%, transparent)",
                  outlineOffset: "-1px",
                }}
              />
            </div>
          </div>

          <div className="relative h-full w-full">
            {/* Horizontal timeline spine */}
            <div className="w-full absolute start-0 top-1/2 -translate-y-1/2 flex items-center h-fit">
              <div
                className="h-[.8vw] w-[.8vw] shrink-0 rounded-full"
                style={activeStyle}
              />
              <div
                className="h-px w-[0%] rounded-full journey-line"
                style={activeStyle}
              />
              <div
                className="h-[.8vw] w-[.8vw] shrink-0 rounded-full"
                style={activeStyle}
              />
            </div>

            {/* Top half */}
            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              <div className="h-full w-[20%] shrink-0 pt-[2vw] text-start">
                <div
                  className="w-12 h-[2px] mb-3"
                  style={{ backgroundColor: activeColor }}
                  aria-hidden="true"
                />
                <h2
                  className={`w-[85%] text-[3vw] font-semibold leading-[1.05] ${
                    isRtl ? "" : "tracking-[-0.025em]"
                  }`}
                >
                  {title}
                </h2>
              </div>

              <div className="w-full flex h-full gap-x-[14vw]">
                {topItems.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[30vw] shrink-0 px-[2.8vw]"
                  >
                    {/* 1px-wide flex column centers the dot dead-on the stem regardless of GSAP scale */}
                    <div className="absolute start-0 top-0 bottom-0 w-px flex flex-col items-center pointer-events-none">
                      <div
                        className={`size-[0.85vw] shrink-0 rounded-full jd-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`flex-1 w-px origin-bottom jl-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    {renderDesktopItemContent(item, false)}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom half */}
            <div className="h-1/2 flex items-center justify-start w-full">
              <div className="w-[33%] shrink-0 pt-[2vw] h-full text-start">
                <p
                  className="w-[82%] text-[1.2vw] leading-[1.45]"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="w-full flex h-full gap-x-[18vw] ms-[6vw]">
                {bottomItems.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[28vw] shrink-0 px-[2.8vw]"
                  >
                    {/* 1px-wide flex column centers the dot dead-on the stem regardless of GSAP scale */}
                    <div className="absolute start-0 top-0 bottom-0 w-px flex flex-col items-center pointer-events-none">
                      <div
                        className={`flex-1 w-px origin-top jl-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`size-[0.85vw] shrink-0 rounded-full jd-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    {renderDesktopItemContent(item, true)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
