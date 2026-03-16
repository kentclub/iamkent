interface Job {
  company: string;
  role: string;
  duration?: string;
  bullets: string[];
  accentColor: string;
}

const jobs: Job[] = [
  {
    company: "Livestorm",
    role: "Product Manager",
    duration: "Feb 2022 – Jan 2024",
    accentColor: "#7c3aed",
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
    accentColor: "#059669",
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
    accentColor: "#d97706",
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
    accentColor: "#6b7280",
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
      <h2 className="font-heading font-bold text-xl text-foreground mb-6 tracking-tight">
        Experience
      </h2>
      <div className="space-y-5">
        {jobs.map((job) => (
          <div
            key={job.company}
            className="pl-4 border-l-2 py-1"
            style={{ borderColor: job.accentColor }}
          >
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-2">
              <h3 className="font-heading font-bold text-base text-foreground">
                {job.company}
              </h3>
              <span className="font-heading text-muted text-sm">
                — {job.role}
                {job.duration && (
                  <span className="text-xs ml-1 opacity-75">
                    · {job.duration}
                  </span>
                )}
              </span>
            </div>
            <ul className="space-y-1">
              {job.bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="font-body text-sm text-foreground/80 flex gap-2"
                >
                  <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-muted/60" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
