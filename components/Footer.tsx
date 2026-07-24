import { LINKEDIN_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-2 pt-10 pb-4">
      <span className="mono text-xs text-foreground-muted">
        Kent Ozcelik · France / Remote EMEA
      </span>
      <span className="mono text-xs text-foreground-muted">
        Built by hand, obviously.{" "}
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground border-b border-border hover:border-foreground transition-colors"
        >
          LinkedIn
        </a>
      </span>
    </footer>
  );
}
