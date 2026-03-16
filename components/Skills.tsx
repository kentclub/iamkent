interface SkillGroup {
  label: string;
  skills: string[];
}

const groups: SkillGroup[] = [
  {
    label: "Product Management",
    skills: [
      "RBAC Design",
      "Billing Flow Design",
      "PLG",
      "Platform Repositioning",
      "OKR Design",
      "Pricing & Packaging",
      "Roadmapping",
      "PRDs",
      "0→1 Building",
      "Go-to-Market",
      "Customer Interviews",
      "Fractional PM",
    ],
  },
  {
    label: "IoT & Hardware",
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
      <h2 className="font-heading font-bold text-xl text-foreground mb-6 tracking-tight">
        Skills &amp; Tools
      </h2>
      <div className="space-y-4">
        {groups.map((group) => (
          <div key={group.label} className="flex flex-wrap gap-x-4 gap-y-2 items-start">
            <span className="font-heading font-semibold text-xs text-muted uppercase tracking-widest w-28 flex-shrink-0 pt-1.5">
              {group.label}
            </span>
            <div className="flex flex-wrap gap-2 flex-1">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-body text-xs text-foreground/80 bg-white border border-border px-2.5 py-1 rounded-md hover:border-accent/40 transition-colors duration-150"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
