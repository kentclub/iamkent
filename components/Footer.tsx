"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { usePostHog } from "posthog-js/react";

export default function Footer() {
  const posthog = usePostHog();

  return (
    <footer className="relative">
      {/* Divider gradient line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/30 to-transparent mb-16" />

      <ScrollReveal>
        <div className="text-center space-y-6">
          <div>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground">
              Let&apos;s talk.
            </h2>
            <p className="font-body text-foreground-muted mt-3 text-base">
              Open to remote roles &mdash; full-time, freelance, or fractional.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://www.linkedin.com/in/kent-albert-ozcelik/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                posthog?.capture("linkedin_clicked", { source: "footer_cta" });
              }}
              className="group inline-flex items-center gap-2.5 bg-accent hover:bg-accent-hover text-white font-heading font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-[0_0_24px_rgba(99,102,241,0.3)]"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          </div>

          <p className="font-body text-xs text-foreground-muted/40 pt-8">
            &copy; {new Date().getFullYear()} Kent Albert Ozcelik
          </p>
        </div>
      </ScrollReveal>
    </footer>
  );
}
