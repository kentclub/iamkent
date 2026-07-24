import ScrollReveal from "@/components/ScrollReveal";

export default function Story() {
  return (
    <section>
      <p className="eyebrow mb-6">The unusual part</p>

      <ScrollReveal>
        <div className="space-y-4 max-w-[62ch] font-body text-foreground-muted leading-relaxed [&_b]:text-foreground [&_b]:font-semibold">
          <p className="text-[18px] text-foreground font-medium">
            A rare combination of three intrapreneur experiences
          </p>
          <p>
            Six years building IoT products <b>alone</b> inside a €2 billion industrial group,
            working directly with the owner. I handled everything from sensor physics and LPWAN
            networks to the business plan. €500k budget, one patent, 200 sensors deployed on real
            rooftops.
          </p>
          <p>
            Two years as <b>Senior PM at Livestorm</b>, a French B2B SaaS scale-up, inside a
            structured product org with proper discovery, analytics and delivery.
          </p>
          <p>
            Then life happened. Our family company&apos;s CEO passed away, and I stepped in to run
            it: a <b>defense logistics firm serving NATO</b>, 20 employees, 3 locations. In two
            years I stabilized operations, grew revenue 20%, got us ISO 27001 certified, hired my
            replacement, and stepped back to oversight.
          </p>
          <p>
            I'm a PM, but I know what payroll pressure, profitability or operational headaches feel like too.
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
