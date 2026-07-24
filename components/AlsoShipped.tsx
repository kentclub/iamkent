interface Ship {
  year: string;
  name: string;
  note: string;
}

const log: Ship[] = [
  { year: "2026", name: "L'Anamnèse", note: "admin tool for French therapists: sessions, bookings, invoices, payments." },
  { year: "2026", name: "Parlons", note: "voice AI agent with long term memory. My wife practices French with it daily." },
  { year: "2026", name: "Alfred", note: "self hosted AI work agent with email, calendar and CRM tools. My learning sandbox." },
  { year: "2025", name: "Doc-ozi", note: "AI calorie tracker tested with a 20 person focus group and weekly user interviews." },
  { year: "2025", name: "Quittus.fr", note: "rent receipt generator for French landlords, built on a keyword gap." },
  { year: "2025", name: "Living in France", note: "full LMS with 34 videos, auth, Stripe and streaming, built from scratch." },
  { year: "2025", name: "Beadbox.co", note: "ecommerce brand I run with my wife. Custom store, Stripe, AI generated content." },
  { year: "2021", name: "Pistashe", note: "imported baklava from Istanbul to France. €20k turnover in 6 months." },
  { year: "2020", name: "Testmonvelo.fr", note: "affiliate site, 200% ROAS on paid traffic, €10k in a year." },
  { year: "2017", name: "Nuageuse.fr", note: "review blog grown with SEO, sold in 2019." },
];

export default function AlsoShipped() {
  return (
    <details className="ship-details" open>
      <summary className="ship-summary mono text-[13px] text-foreground-muted py-3.5 cursor-pointer select-none hover:text-foreground transition-colors">
        More shipped since 2014
      </summary>
      <ul className="border-t border-border">
        {log.map((s) => (
          <li
            key={s.name}
            className="flex gap-4 items-baseline py-3 border-b border-border text-[14.5px]"
          >
            <span className="mono text-xs text-foreground-muted min-w-[44px]">{s.year}</span>
            <span>
              <b className="font-semibold text-foreground">{s.name}</b>{" "}
              <span className="text-foreground-muted">· {s.note}</span>
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
