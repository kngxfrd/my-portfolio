"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  SquareArrowOutUpRight,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import type { ReactNode } from "react";

import { EMAIL, GMAIL_COMPOSE, MAILTO } from "@/lib/contact";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * "Contact" opens a small menu: email app, Gmail in the browser, or copy the
 * address. Works the same with a mouse, keyboard or touch.
 */
export function ContactButton({
  placement = "bottom",
}: {
  /** Open the menu above the button where space below is clipped. */
  placement?: "top" | "bottom";
}): ReactNode {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent): void => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleCopy = async (): Promise<void> => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(EMAIL);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const itemClass =
    "focus-ring flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-foreground/5";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        style={{ borderRadius: 12 }}
        className="focus-ring bg-foreground text-background inline-flex h-11 cursor-pointer items-center justify-center gap-2 px-5 text-sm font-medium transition-opacity hover:opacity-90"
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        Contact
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            initial={{
              opacity: 0,
              y: placement === "top" ? 6 : -6,
              scale: 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "top" ? 6 : -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE }}
            className={`border-foreground/10 bg-background absolute left-0 z-50 w-72 rounded-2xl border p-1.5 shadow-xl ${placement === "top" ? "bottom-full mb-2 origin-bottom-left" : "top-full mt-2 origin-top-left"}`}
          >
            <p className="text-foreground/55 truncate px-3 pt-2 pb-1.5 text-xs">
              {EMAIL}
            </p>
            <a
              role="menuitem"
              href={MAILTO}
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              Send an email
            </a>
            <a
              role="menuitem"
              href={GMAIL_COMPOSE}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              <SquareArrowOutUpRight
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              Write in Gmail
            </a>
            <button
              type="button"
              role="menuitem"
              onClick={handleCopy}
              className={`${itemClass} cursor-pointer`}
            >
              {copied ? (
                <Check
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
              ) : (
                <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span aria-live="polite">
                {copied ? "Copied!" : "Copy email address"}
              </span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
