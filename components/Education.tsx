export default function Education() {
  return (
    <section>
      <h2 className="font-heading font-bold text-xl text-foreground mb-4 tracking-tight">
        Education
      </h2>
      <div className="space-y-2">
        <p className="font-body text-base text-foreground/80">
          <span className="font-heading font-semibold text-foreground">INSA Strasbourg</span>
          {" "}— Industrial Engineering (Mechanical Engineering track) · Graduated 2015 · Grande Ecole
        </p>
        <ul className="space-y-1 pl-4">
          <li className="font-body text-sm text-foreground/70 flex gap-2">
            <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-muted/60" />
            <span>Harvard CS50 — Introduction to Computer Science (2015)</span>
          </li>
          <li className="font-body text-sm text-foreground/70 flex gap-2">
            <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-muted/60" />
            <span>INSA 40-hour entrepreneurship course</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
