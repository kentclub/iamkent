import ScrollReveal from "@/components/ScrollReveal";

interface Job {
  company: string;
  role: string;
  duration?: string;
  bullets: string[];
  accentColor: string;
  icon: string;
}

const jobs: Job[] = [
  {
    company: "Livestorm",
    role: "Product Manager",
    duration: "Feb 2022 – Jan 2024",
    accentColor: "#7c3aed",
    icon: "L",
    bullets: [
      "Owned the product dashboard end to end in a B2B SaaS video engagement / webinar platform",
      "Managed a cross-functional tribe of 10: 5 engineers, 1 designer, 1 EM, 1 support engineer, 1 staff engineer",
      "Led the roles & permissions system remake — drove adoption for non-webinar use cases (meetings, trainings, 1:1 reviews) as the company repositioned",
      "Led the pricing system rewrite — restructured packaging, plan logic, and billing flows, reducing friction and enabling adoption of the wider product surface",
      "Scaled customer interview pipeline from ad hoc to ~10 structured interviews/month",
      "Enhanced analytics tracking with Amplitude & Segment — improved event taxonomy and data quality",
    ],
  },
  {
    company: "Soprema",
    role: "IoT Product Manager / Business Unit Builder",
    duration: "6 years",
    accentColor: "#10b981",
    icon: "S",
    bullets: [
      "Built the entire IoT business unit from scratch, solo, inside a $3B industrial roofing company — leak detection, smart watering, water management",
      "100,000 devices deployed, €1.5M revenue generated, 5 hardware suppliers managed simultaneously, 1 patent filed",
      "End-to-end ownership: dashboard development, supplier sourcing & negotiation, service contracts, business model, field tests, go-to-market",
      "Deep LPWAN expertise: Sigfox, LoRaWAN — protocol selection, network planning, sensor payload design",
      "Featured on BFM Business TV discussing Soprema's IoT innovation",
    ],
  },
  {
    company: "Frava",
    role: "Head of Product (Freelance)",
    duration: "Feb 2024 – Jan 2026",
    accentColor: "#f59e0b",
    icon: "F",
    bullets: [
      "Led product for a B2B SaaS modeling agency management tool — grew from 0 to 20 paying companies",
      "Redesigned pricing with a hybrid model: feature tiers + 'number of models' dimension + add-ons",
      "Built the entire analytics pipeline with PostHog — tracked all funnel steps and KPIs end to end",
      "Built a recording-based feedback ingestion system (Notion + n8n) segmented by geography, client size, and use case",
      "Set up n8n outreach automation for personalized demo booking with agency owners",
      "Created SOPs, roadmap, feedback processes, and OKR framework from scratch",
    ],
  },
  {
    company: "Delta D&T",
    role: "Head of Operations",
    duration: "Since Jan 2024",
    accentColor: "#64748b",
    icon: "D",
    bullets: [
      "Family company in road & sea transportation and customs brokerage — ~15 employees, ~€200K annual revenue",
      "Stepped in after unexpected CEO passing — crisis leadership with no other family member able to take second-in-command",
      "Grew revenue 20% YoY through operational systematization — revamped IT, set up OKRs, budgeting, performance reviews",
      "Rebranded the company around its core defense logistics business, hired contractors for outbound marketing (email + Google Ads)",
    ],
  },
];

export default function Experience() {
  return (
    <section>
      <h2 className="section-heading font-heading font-bold text-sm uppercase tracking-widest text-foreground-muted mb-10">
        Experience
      </h2>

      <div className="space-y-6">
        {jobs.map((job, i) => (
          <ScrollReveal key={job.company} delay={i * 100}>
            <div
              className="glass-card rounded-2xl p-6 sm:p-8 group border-l-[3px]"
              style={{ borderLeftColor: job.accentColor }}
            >
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Company icon */}
                <div
                  className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-heading font-bold text-sm text-white/90"
                  style={{ background: `${job.accentColor}22`, color: job.accentColor }}
                >
                  {job.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-heading font-bold text-lg text-foreground">
                      {job.company}
                    </h3>
                    <span className="font-heading text-foreground-muted text-sm">
                      {job.role}
                    </span>
                  </div>
                  {job.duration && (
                    <p className="font-body text-xs text-foreground-muted/70 mt-1">
                      {job.duration}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="font-body text-sm text-foreground/80 flex gap-3 leading-relaxed"
                      >
                        <span
                          className="mt-2 flex-shrink-0 w-1 h-1 rounded-full"
                          style={{ backgroundColor: job.accentColor, opacity: 0.6 }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
