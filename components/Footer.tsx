export default function Footer() {
  return (
    <footer className="py-8 text-center space-y-4">
      <div>
        <h2 className="font-heading font-bold text-2xl text-foreground">
          Let&apos;s talk.
        </h2>
        <p className="font-body text-muted mt-1.5">
          Open to remote roles — full-time, freelance, or fractional.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href="https://www.linkedin.com/in/kent-albert-ozcelik/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-heading font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          Connect on LinkedIn
        </a>
        <a
          href="mailto:kentozcelik@gmail.com"
          className="inline-flex items-center gap-2 border border-border hover:border-accent hover:text-accent text-foreground font-heading font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors duration-150"
        >
          kentozcelik@gmail.com
        </a>
      </div>
      <p className="font-body text-xs text-muted/60 pt-4">
        © {new Date().getFullYear()} Kent Albert Ozcelik
      </p>
    </footer>
  );
}
