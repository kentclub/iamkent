import ScrollReveal from "@/components/ScrollReveal";

export default function Education() {
  return (
    <section>
      <h2 className="section-heading font-heading font-bold text-sm uppercase tracking-widest text-foreground-muted mb-10">
        Education
      </h2>

      <ScrollReveal>
        <div className="glass-card rounded-2xl p-6 sm:p-8">
          <div className="flex items-start gap-4 sm:gap-5">
            {/* Institution icon */}
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
              </svg>
            </div>

            <div className="flex-1">
              <h3 className="font-heading font-bold text-lg text-foreground">
                INSA Strasbourg
              </h3>
              <p className="font-body text-sm text-foreground/60 mt-1">
                Industrial Engineering (Mechanical Engineering track) &middot; Graduated 2015 &middot; Grande Ecole
              </p>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <div className="flex items-start gap-3 flex-1 bg-surface/50 rounded-xl px-4 py-3 border border-border">
                  <span className="font-heading font-bold text-accent text-sm mt-0.5">CS50</span>
                  <div>
                    <p className="font-body text-sm text-foreground/70">Harvard CS50</p>
                    <p className="font-body text-xs text-foreground-muted">Introduction to Computer Science, 2015</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 flex-1 bg-surface/50 rounded-xl px-4 py-3 border border-border">
                  <span className="font-heading font-bold text-accent-warm text-sm mt-0.5">E-ship</span>
                  <div>
                    <p className="font-body text-sm text-foreground/70">INSA Entrepreneurship</p>
                    <p className="font-body text-xs text-foreground-muted">40-hour entrepreneurship course</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
