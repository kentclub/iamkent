import ScrollReveal from "@/components/ScrollReveal";

interface Project {
  name: string;
  status: "Active" | "Sold" | "Live" | "Stopped" | "Validated & Stopped";
  description: string;
  result: string;
  skills: string;
  url?: string;
}

const projects: Project[] = [
  {
    name: "Inthelligence.com",
    status: "Active",
    description:
      "AI-powered competitive intelligence tool. Analyzes websites, identifies competitors, generates sales battle cards.",
    result: "In development/validation phase",
    skills: "AI/LLM, web scraping, NLP, competitive analysis",
    url: "https://inthelligence.com",
  },
  {
    name: "nuageuse.fr",
    status: "Sold",
    description:
      "Affiliate/SEO website in household goods niche. Built from scratch, grew organically, and sold.",
    result: "Sold for ~\u20AC6,000",
    skills: "SEO, affiliate marketing, micro-M&A, digital asset valuation",
  },
  {
    name: "nserden.com",
    status: "Live",
    description:
      "Clinical psychology practice site. Full WordPress-to-Next.js migration with custom design system and dual-page SEO strategy.",
    result: "Consistently generating leads since 2019",
    skills: "Next.js, SEO, CRO, international SEO, migration",
    url: "https://nserden.com",
  },
  {
    name: "testmonvelo.fr",
    status: "Stopped",
    description:
      "Consumer guide blog on electric vehicles generating revenue via affiliate links (Amazon + e-commerce).",
    result: "\u20AC10.6K revenue, \u20AC5.2K profit in 2019",
    skills: "Affiliate marketing, Ahrefs, Google Ads, ROAS tracking",
  },
  {
    name: "Quittus.fr",
    status: "Live",
    description:
      "Online tool for French landlords to generate monthly rent receipts. SEO-first, validate-before-build strategy.",
    result: "Growing traffic organically via SEO",
    skills: "SEO, landing pages, French legal tech, WTP validation",
    url: "https://quittus.fr",
  },
  {
    name: "LMS Moving to France",
    status: "Validated & Stopped",
    description:
      "Full LMS platform helping Turkish high schoolers prepare for French universities. Videos, profiles, payments.",
    result: "40 webinar attendees \u2014 WTP failed, parents self-solved",
    skills: "Supabase, Stripe, edge functions, webinar-led validation",
  },
  {
    name: "Adres: Yurt D\u0131\u015f\u0131",
    status: "Active",
    description:
      "Podcast about expat life in Europe targeting the Turkish expat and student audience. Launched March 2026.",
    result: "3 episodes published, weekly cadence",
    skills: "Podcast production, content creation, personal branding",
  },
];

const statusConfig: Record<
  Project["status"],
  { dot: string; text: string; bg: string }
> = {
  Active: {
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  Sold: {
    dot: "bg-blue-500",
    text: "text-blue-700",
    bg: "bg-blue-50",
  },
  Live: {
    dot: "bg-emerald-500",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
  },
  Stopped: {
    dot: "bg-stone-400",
    text: "text-stone-500",
    bg: "bg-stone-100",
  },
  "Validated & Stopped": {
    dot: "bg-amber-500",
    text: "text-amber-700",
    bg: "bg-amber-50",
  },
};

export default function Projects() {
  return (
    <section>
      <h2 className="section-heading font-heading font-bold text-sm uppercase tracking-widest text-foreground-muted mb-10">
        Built &amp; Shipped
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, i) => {
          const styles = statusConfig[project.status];
          const content = (
            <div className="glass-card group h-full rounded-2xl p-5 sm:p-6 flex flex-col gap-3.5">
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-heading font-bold text-base text-foreground leading-snug">
                  {project.name}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-heading font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${styles.bg} ${styles.text}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${styles.dot}`}
                  />
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="font-body text-sm text-foreground/60 leading-relaxed">
                {project.description}
              </p>

              {/* Result — highlighted */}
              <p className="font-heading text-xs text-foreground/90 font-semibold">
                {project.result}
              </p>

              {/* Skills */}
              <p className="font-body text-xs text-foreground-muted flex-1">
                {project.skills}
              </p>

              {/* Visit link indicator */}
              {project.url && (
                <span className="inline-flex items-center gap-1.5 font-heading text-xs text-accent opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                  Visit
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              )}
            </div>
          );

          return (
            <ScrollReveal key={project.name} delay={i * 60}>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {content}
                </a>
              ) : (
                <div>{content}</div>
              )}
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
