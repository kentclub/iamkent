"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { usePostHog } from "posthog-js/react";

interface Proof {
  name: string;
  badge: { type: "live" | "org"; label: string };
  body: React.ReactNode;
  outcome: string;
  link?: { href: string; label: string };
}

const proofs: Proof[] = [
  {
    name: "Inthelligence",
    badge: { type: "live", label: "LIVE" },
    body: (
      <>
        An agentic competition analysis tool. It finds your competitors, breaks down their
        positioning, scrapes real user feedback and turns it into{" "}
        <b>battle cards for sales calls</b>. I found the problem, built it solo, and shipped
        it. Real teams use it every month.
      </>
    ),
    outcome: "→ live product, ~10 active users/month, built end to end by me",
    link: { href: "https://inthelligence.com", label: "Try it now ↗" },
  },
  {
    name: "Nserden.com",
    badge: { type: "live", label: "LIVE" },
    body: (
      <>
        My wife&apos;s therapy practice. I rebuilt the site in Next.js, then ran the whole
        growth side: <b>keyword targeting, Google and Meta ads, funnel and conversion work</b>.
        She does the sessions. I do everything before the first call.
      </>
    ),
    outcome: "→ 0 to €2,000/month in the first 3 months",
    link: { href: "https://nserden.com", label: "See it live ↗" },
  },
  {
    name: "Roles & permissions remake",
    badge: { type: "org", label: "LIVESTORM · SENIOR PM" },
    body: (
      <>
        Led the full rework of the permission system at a B2B SaaS scale-up:{" "}
        <b>600+ permissions rethought</b> for enterprise use cases, with a retro compatible
        migration for every existing account. Discovery, spec, edge cases, delivery. Team of 8.
      </>
    ),
    outcome: "→ shipped to the entire user base, zero broken accounts",
  },
];

export default function Receipts() {
  const posthog = usePostHog();

  return (
    <section>
      <p className="eyebrow mb-6">Proof of work</p>

      <div className="flex flex-col gap-4">
        {proofs.map((p, i) => (
          <ScrollReveal key={p.name} delay={i * 70}>
            <article className="card p-6">
              <div className="flex items-center gap-2.5 flex-wrap mb-2.5">
                <h3 className="font-heading font-bold text-[19px] text-foreground">
                  {p.name}
                </h3>
                {p.badge.type === "live" ? (
                  <span className="badge badge-live">
                    <span className="dot" />
                    {p.badge.label}
                  </span>
                ) : (
                  <span className="badge badge-org">{p.badge.label}</span>
                )}
              </div>

              <p className="font-body text-[15.5px] text-foreground-muted leading-relaxed [&_b]:text-foreground [&_b]:font-semibold">
                {p.body}
              </p>

              <p className="outcome mt-3.5 pt-3.5 border-t border-dashed border-border">
                {p.outcome}
              </p>

              {p.link && (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => posthog?.capture("product_card_click", { product: p.name })}
                  className="inline-block mt-3.5 font-heading font-semibold text-sm text-foreground border-b-[1.5px] border-accent hover:text-accent transition-colors"
                >
                  {p.link.label}
                </a>
              )}
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
