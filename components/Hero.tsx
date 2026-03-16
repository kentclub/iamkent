"use client";

import Image from "next/image";

export default function Hero() {
  function openChat() {
    window.dispatchEvent(new CustomEvent("open-chat"));
  }

  return (
    <section className="space-y-6">
      {/* Top row: avatar + name */}
      <div className="flex items-center gap-5">
        <div className="relative flex-shrink-0">
          <div className="w-[100px] h-[100px] rounded-full overflow-hidden border-2 border-border shadow-sm">
            <Image
              src="/kent-headshot.jpg"
              alt="Kent Albert Ozcelik"
              width={100}
              height={100}
              className="object-cover w-full h-full"
              priority
            />
          </div>
        </div>

        <div>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-foreground leading-tight">
            Kent Albert Ozcelik
          </h1>
          <p className="font-heading text-muted text-sm sm:text-base mt-1 tracking-wide">
            Product Manager · B2B SaaS &amp; IoT · Builder
          </p>
        </div>
      </div>

      {/* Location + languages */}
      <p className="text-sm text-muted font-body">
        Strasbourg, France ·{" "}
        <span title="English">English 🇬🇧</span>{" "}
        <span title="French">French 🇫🇷</span>{" "}
        <span title="Turkish">Turkish 🇹🇷</span>
      </p>

      {/* Elevator pitch */}
      <p className="font-body text-base sm:text-lg text-foreground leading-relaxed max-w-[600px]">
        ~9 years across B2B SaaS and IoT. Managed a cross-functional tribe of
        10 at Livestorm, then single-handedly built an IoT business unit inside
        a $3B industrial company — shipping 3 connected products, deploying
        100,000 devices, and generating &euro;1.5M in revenue. Grew a B2B SaaS
        tool from 0 to 20 companies as Head of Product. Trilingual builder who
        thinks in systems, moves across hardware and software, and ships side
        projects on his own stack.
      </p>

      {/* CTAs */}
      <div className="flex flex-wrap gap-3">
        <a
          href="https://www.linkedin.com/in/kent-albert-ozcelik/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-heading font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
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
        <button
          onClick={openChat}
          className="inline-flex items-center gap-2 border border-border hover:border-accent hover:text-accent text-foreground font-heading font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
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
        </button>
      </div>
    </section>
  );
}
