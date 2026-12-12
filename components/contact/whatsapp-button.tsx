"use client";

import { useState, type ReactNode } from "react";
import { SiWhatsapp } from "react-icons/si";

import { WHATSAPP_USERNAME } from "@/lib/contact";

/** Copies the WhatsApp username, since usernames have no web chat link. */
export function WhatsAppButton(): ReactNode {
  const [copied, setCopied] = useState(false);
  const handle = `@${WHATSAPP_USERNAME}`;

  const copy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(handle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.prompt("WhatsApp username", handle);
    }
  };

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        onClick={copy}
        aria-label={`WhatsApp ${handle}, copy username`}
        title={`WhatsApp: ${handle} (click to copy)`}
        className="border-foreground/8 hover:border-foreground/20 focus-ring bg-background text-foreground/70 hover:text-foreground inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors"
      >
        <SiWhatsapp className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        role="status"
        className={`bg-foreground text-background pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap shadow-lg transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}
      >
        {copied ? `Copied ${handle}, search it in WhatsApp` : ""}
      </span>
    </span>
  );
}
