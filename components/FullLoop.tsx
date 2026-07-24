import ScrollReveal from "@/components/ScrollReveal";

interface Principle {
  key: string;
  body: React.ReactNode;
}

const principles: Principle[] = [
  {
    key: "PROBLEM VALIDATION",
    body: (
      <>
        Nothing else matters without it. I stress test assumptions on purpose, with{" "}
        <b>properly segmented user interviews</b>.
      </>
    ),
  },
  {
    key: "HANDS ON",
    body: (
      <>
        I <b>prototype, instrument, measure and iterate myself</b>, using whatever gets it
        shipped fastest.
      </>
    ),
  },
  {
    key: "STRATEGY AWARE",
    body: (
      <>
        I care about the business side and the runway. I have run marketing and sales, and{" "}
        <b>owned the P&amp;L</b>.
      </>
    ),
  },
  {
    key: "FOUNDING PM",
    body: (
      <>
        I was the <b>only product person for six years</b>. I know when to install process and
        when to keep it rough and move fast.
      </>
    ),
  },
];

export default function FullLoop() {
  return (
    <section>
      <p className="eyebrow mb-6">How I work</p>

      <ul>
        {principles.map((p, i) => (
          <ScrollReveal key={p.key} delay={i * 60}>
            <li className="flex flex-col sm:flex-row gap-1 sm:gap-4 items-baseline py-4 border-b border-border last:border-b-0">
              <span className="mono text-xs text-accent min-w-[150px] flex-shrink-0">
                {p.key}
              </span>
              <p className="font-body text-[15.5px] text-foreground-muted leading-relaxed [&_b]:text-foreground [&_b]:font-semibold">
                {p.body}
              </p>
            </li>
          </ScrollReveal>
        ))}
      </ul>
    </section>
  );
}
