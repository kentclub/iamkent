"use client";

import { useEffect, useRef, useState } from "react";
import { usePostHog } from "posthog-js/react";

const links = [
  { href: "#proof", label: "Proof" },
  { href: "#how", label: "How I work" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const posthog = usePostHog();
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = document.getElementById("hero-cta");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = !entry.isIntersecting;
        setVisible(nowVisible);
        if (!nowVisible) setMenuOpen(false);
      },
      { threshold: 0 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function handlePointerDown(e: PointerEvent) {
      const target = e.target as Node;
      if (
        menuRef.current?.contains(target) ||
        toggleRef.current?.contains(target)
      ) {
        return;
      }
      setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <div className="relative mx-auto max-w-content px-5 sm:px-6">
        <div className="mt-3 flex items-center justify-between rounded-xl border border-border bg-[#fcfcfa]/85 px-4 sm:px-5 py-2.5 backdrop-blur-md shadow-[0_4px_20px_rgba(22,33,28,0.05)]">
          <a href="#top" className="mono text-[13px] text-foreground-muted hover:text-foreground transition-colors">
            iamkent.com
          </a>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden md:flex items-center gap-5">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="font-heading text-[13px] text-foreground-muted hover:text-foreground transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-border text-foreground-muted hover:text-foreground hover:border-accent/40 transition-colors"
            >
              {menuOpen ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                </svg>
              )}
            </button>
            <a
              href="#contact"
              onClick={() => posthog?.capture("nav_get_in_touch_click")}
              className="inline-flex items-center bg-foreground hover:bg-ink-hover text-[#fcfcfa] font-heading font-semibold text-xs px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Get in touch
            </a>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-nav-menu" className="md:hidden absolute inset-x-5 sm:inset-x-6 top-full mt-2 z-40">
            <div
              ref={menuRef}
              className="rounded-xl border border-border bg-[#fcfcfa]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(22,33,28,0.08)] p-2 flex flex-col"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg font-heading text-sm text-foreground-muted hover:text-foreground hover:bg-surface-raised transition-colors"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
