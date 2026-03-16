import ScrollReveal from "@/components/ScrollReveal";

interface SkillGroup {
  label: string;
  skills: string[];
  accent: string;
}

const groups: SkillGroup[] = [
  {
    label: "Product Management",
    accent: "#6366f1",
    skills: [
      "RBAC Design",
      "Billing Flow Design",
      "PLG",
      "Platform Repositioning",
      "OKR Design",
      "Pricing & Packaging",
      "Roadmapping",
      "PRDs",
      "0\u21921 Building",
      "Go-to-Market",
      "Customer Interviews",
      "Fractional PM",
    ],
  },
  {
    label: "IoT & Hardware",
    accent: "#10b981",
    skills: [
      "LPWAN",
      "Sigfox",
      "LoRaWAN",
      "Device Fleet at Scale",
      "Patent Filing",
      "Supply Chain (5 suppliers)",
      "Sensor Payload Design",
      "Field Testing",
      "Hardware Prototyping",
    ],
  },
  {
    label: "Analytics & Data",
    accent: "#f59e0b",
    skills: [
      "Amplitude",
      "Segment",
      "PostHog",
      "Event Taxonomy",
      "Funnel Analysis",
      "Lead Qualification",
      "Customer Segmentation",
      "Data Quality",
    ],
  },
  {
    label: "SEO / Growth",
    accent: "#f43f5e",
    skills: [
      "Ahrefs",
      "Google Ads",
      "CRO",
      "Affiliate Marketing",
      "ROAS Tracking",
      "Outbound Automation",
      "Content Strategy",
      "Landing Pages",
    ],
  },
  {
    label: "Web Dev",
    accent: "#06b6d4",
    skills: [
      "Next.js",
      "React",
      "Supabase",
      "Stripe",
      "Edge Functions",
      "Auth",
      "Vercel",
      "Cloudflare",
      "Chatbot Dev",
    ],
  },
  {
    label: "AI & Automation",
    accent: "#a855f7",
    skills: [
      "n8n",
      "LLM Integration",
      "Prompt Engineering",
      "Pipeline Design",
      "Web Scraping",
      "AI Agent Workflows",
      "Feedback Ingestion",
    ],
  },
  {
    label: "Leadership & Ops",
    accent: "#64748b",
    skills: [
      "Crisis Leadership",
      "Tribe Management (10)",
      "P&L Ownership",
      "HR & Reviews",
      "SOP Creation",
      "OKR Implementation",
      "IT Infrastructure",
    ],
  },
  {
    label: "Business & Strategy",
    accent: "#ec4899",
    skills: [
      "0-to-1 Building",
      "Pricing Experimentation",
      "WTP Validation",
      "Micro-M&A",
      "SaaS Unit Economics",
      "Channel Sales",
      "Contract Negotiation",
    ],
  },
];

export default function Skills() {
  return (
    <section>
      <h2 className="section-heading font-heading font-bold text-sm uppercase tracking-widest text-foreground-muted mb-10">
        Skills &amp; Tools
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {groups.map((group, i) => (
          <ScrollReveal key={group.label} delay={i * 60}>
            <div
              className="glass-card rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: group.accent }}
                />
                <span className="font-heading font-semibold text-xs uppercase tracking-widest text-foreground-muted">
                  {group.label}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-tag font-body text-xs text-foreground/70 border border-border px-2.5 py-1.5 rounded-lg cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
