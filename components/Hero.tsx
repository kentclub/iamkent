"use client";

import Image from "next/image";
import { usePostHog } from "posthog-js/react";
import { LINKEDIN_URL } from "@/lib/site";

const stats = [
  { value: "8", label: "apps shipped solo" },
  { value: "€47k", label: "earned outside jobs" },
  { value: "1", label: "patent registered" },
  { value: "10 yrs", label: "hardware to SaaS" },
];

export default function Hero() {
  const posthog = usePostHog();

  return (
    <section className="pt-14 sm:pt-20">
      {/* Status */}
      <div className="hero-stagger-1 flex items-center gap-2.5 mb-8">
        <span className="relative flex h-2 w-2">
          <span className="animate-[livePulse_2s_infinite] absolute inline-flex h-full w-full rounded-full bg-accent" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        <span className="mono text-[11px] tracking-[0.12em] uppercase text-foreground-muted">
          Open to a first product hire role
        </span>
      </div>

      {/* Two columns: headline/CTA + identity card */}
      <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-start">
        {/* Left — headline, subline, actions */}
        <div className="order-2 md:order-1">
          <h1 className="hero-stagger-2 font-heading font-extrabold text-[clamp(34px,5.2vw,56px)] leading-[1.04] tracking-[-0.02em] text-foreground max-w-[15ch]">
            A Builder who Product Manages
          </h1>

          <p className="hero-stagger-3 font-body text-lg sm:text-[19px] text-foreground-muted leading-relaxed max-w-[54ch] mt-6">
            I&apos;m Kent. 10 years shipping products:{" "}
            <strong className="text-foreground font-semibold">IoT sensors on rooftops</strong>,{" "}
            <strong className="text-foreground font-semibold">B2B SaaS at scale</strong>, and{" "}
            <strong className="text-foreground font-semibold">8 apps</strong> I designed, coded,
            launched and grew myself.
          </p>

          <div id="hero-cta" className="hero-stagger-4 mt-8">
            <div className="flex flex-wrap gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => posthog?.capture("cta_linkedin_click", { source: "hero" })}
                className="btn btn-primary"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                Connect on LinkedIn
              </a>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("open-chat", { detail: { source: "hero_cta" } })
                  )
                }
                className="btn btn-ghost bg-transparent cursor-pointer"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
                Ask AI about Kent
                <span className="mono text-[9px] font-bold bg-accent-soft text-accent px-1.5 py-0.5 rounded">
                  AI
                </span>
              </button>
            </div>

            <p className="mono text-[11px] text-foreground-muted mt-4 flex items-center gap-1.5">
              <span className="text-accent" aria-hidden="true">★</span>
              Powered by AI trained on Kent&apos;s career data
            </p>
          </div>
        </div>

        {/* Right — identity: photo + basic info */}
        <aside className="hero-stagger-2 order-1 md:order-2 flex flex-row md:flex-col items-center md:items-start gap-4 md:gap-5 md:w-[240px]">
          <div className="relative w-[104px] h-[104px] md:w-[210px] md:h-[210px] rounded-full overflow-hidden border border-border shadow-[0_8px_28px_rgba(22,33,28,0.08)] flex-shrink-0">
            <Image
              src="/kent-headshot.jpg"
              alt="Kent Albert Ozcelik"
              fill
              sizes="210px"
              className="object-cover"
              priority
            />
          </div>

          <div className="md:mt-1">
            <p className="font-heading font-bold text-lg leading-tight text-foreground">
              Kent Albert Ozcelik
            </p>
            <p className="font-body text-sm text-foreground-muted mt-1 leading-snug">
              Product Manager
            </p>
            <div className="mono text-[11px] text-foreground-muted mt-3 space-y-0.5 leading-relaxed">
              <p>Strasbourg, France</p>
              <p>French · Turkish · English</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Stat strip */}
      <div className="hero-stagger-5 stat-strip mt-12">
        {stats.map((s) => (
          <div key={s.label}>
            <b className="mono block text-2xl font-medium tracking-[-0.01em] text-foreground">
              {s.value}
            </b>
            <span className="mono text-[11px] text-foreground-muted mt-1 block leading-tight">
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
