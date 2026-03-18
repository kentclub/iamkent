"use client";

import Image from "next/image";
import { usePostHog } from "posthog-js/react";

export default function Hero() {
  const posthog = usePostHog();

  function openChat() {
    posthog?.capture("ai_chat_opened", { source: "hero_cta" });
    window.dispatchEvent(new CustomEvent("open-chat", { detail: { source: "hero_cta" } }));
  }

  return (
    <section className="relative">
      {/* Top bar — status indicator */}
      <div className="hero-stagger-1 flex items-center gap-2 mb-8">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-emerald" />
        </span>
        <span className="font-heading text-xs tracking-widest uppercase text-foreground-muted">
          Open to remote roles
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end gap-8 md:gap-12">
        {/* Avatar */}
        <div className="hero-stagger-2 relative flex-shrink-0">
          <div className="relative w-[120px] h-[120px] md:w-[140px] md:h-[140px] rounded-full overflow-hidden ring-2 ring-white ring-offset-2 shadow-lg transition-transform duration-300 hover:scale-[1.03]">
            <Image
              src="/kent-headshot.jpg"
              alt="Kent Albert Ozcelik"
              width={140}
              height={140}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        <div className="hero-stagger-3 flex-1 space-y-5">
          <div>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1.05] tracking-tight">
              Kent Albert
              <br />
              <span className="gradient-text">Ozcelik</span>
            </h1>
            <p className="font-heading text-foreground-muted text-sm sm:text-base mt-3 tracking-wide">
              Product Manager &middot; B2B SaaS &amp; IoT &middot; Builder
            </p>
          </div>

          {/* Location + languages */}
          <div className="hero-stagger-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-foreground-muted font-body">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Strasbourg, France
            </span>
            <span className="hidden sm:inline text-border">|</span>
            <span>English &middot; French &middot; Turkish</span>
          </div>
        </div>
      </div>

      {/* Elevator pitch */}
      <p className="hero-stagger-5 font-body text-base sm:text-lg text-foreground/80 leading-relaxed max-w-[680px] mt-10">
        ~9 years across B2B SaaS and IoT. Managed a cross-functional tribe of
        10 at Livestorm, then single-handedly built an IoT business unit inside
        a $3B industrial company — shipping 3 connected products, deploying
        100,000 devices, and generating &euro;1.5M in revenue. Grew a B2B SaaS
        tool from 0 to 20 companies as Head of Product. Trilingual builder who
        thinks in systems, moves across hardware and software, and ships side
        projects on his own stack.
      </p>

      {/* Stats ribbon — mini cards */}
      <div className="hero-stagger-6 flex flex-wrap gap-3 sm:gap-4 mt-10">
        {[
          { value: "9+", label: "Years experience" },
          { value: "100K", label: "Devices deployed" },
          { value: "€1.5M", label: "Revenue generated" },
          { value: "3", label: "Languages spoken" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white border border-border rounded-xl px-5 py-4 shadow-sm flex flex-col">
            <span className="font-heading text-accent font-extrabold text-2xl sm:text-3xl stat-number">
              {stat.value}
            </span>
            <span className="font-body text-xs text-foreground-muted mt-0.5">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="hero-stagger-7 flex flex-wrap gap-3 mt-8">
        <a
          href="https://www.linkedin.com/in/kent-albert-ozcelik/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => {
            posthog?.capture("linkedin_clicked", { source: "hero_cta" });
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
          <svg className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
        <button
          onClick={openChat}
          className="group inline-flex items-center gap-2.5 bg-white border border-border text-foreground hover:border-accent/40 hover:text-accent font-heading font-semibold text-sm px-6 py-3 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
              clipRule="evenodd"
            />
          </svg>
          Ask AI about Kent
          <span className="inline-flex items-center justify-center text-[10px] font-heading font-bold bg-accent/20 text-accent-hover px-1.5 py-0.5 rounded-md">
            AI
          </span>
        </button>
      </div>

      {/* AI annotation */}
      <p className="hero-stagger-8 text-xs text-foreground-muted mt-3 flex items-center gap-1.5">
        <svg className="w-3 h-3 text-accent" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6L12 17.2 5.8 21.7l2.4-7.6L2 9.6h7.6L12 2z"/>
        </svg>
        Powered by AI trained on Kent&apos;s career data
      </p>
    </section>
  );
}
