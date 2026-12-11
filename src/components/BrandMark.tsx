import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
}

export function BrandMark({ variant = "dark" }: BrandMarkProps) {
  const strokeColor =
    variant === "light" ? "var(--color-primary-ink)" : "var(--color-primary)";
  const accentColor =
    variant === "light" ? "#5FC2BC" : "var(--color-accent)";
  const textColor =
    variant === "light" ? "var(--color-primary-ink)" : "var(--color-primary)";

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 select-none">
      {/* Geometric architectural mark — never mirrored in RTL */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-6 h-6 sm:w-7 sm:h-7 shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="25"
          height="25"
          rx="2"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <path
          d="M8 20V8H14.5C17.2614 8 19.5 10.2386 19.5 13C19.5 15.7614 17.2614 18 14.5 18H11.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        <line
          x1="14"
          y1="20"
          x2="20"
          y2="20"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <span
        dir="ltr"
        className="text-[0.9375rem] sm:text-[1.0625rem] font-semibold tracking-[-0.015em] whitespace-nowrap"
        style={{ color: textColor, fontFamily: "var(--font-en)" }}
      >
        Insurance Services
      </span>
    </span>
  );
}
