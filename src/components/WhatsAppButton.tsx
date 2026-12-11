import React from "react";
import { MessageCircle } from "lucide-react";
import { SiteContent } from "@/lib/dictionary";

interface WhatsAppButtonProps {
  content: SiteContent;
}

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "971500000192";

export function WhatsAppButton({ content }: WhatsAppButtonProps) {
  const sanitizedNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  const href = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(
    content.whatsapp.prefilledMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={content.whatsapp.ariaLabel}
      style={{ zIndex: "var(--z-floating)" }}
      className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 inline-flex items-center gap-2 min-h-[40px] sm:min-h-[44px] px-3 sm:px-4 rounded-[var(--radius-control)] bg-[var(--color-accent)] text-[var(--color-accent-ink)] text-[0.8125rem] sm:text-[0.875rem] font-medium border border-white/15 shadow-[0_2px_10px_rgba(20,44,69,0.18)] hover:bg-[var(--color-accent-hover)] transition-colors duration-150 whitespace-nowrap"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{content.whatsapp.label}</span>
    </a>
  );
}
