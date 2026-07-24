"use client";

import { FormEvent, useState } from "react";
import { usePostHog } from "posthog-js/react";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const posthog = usePostHog();
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"), // honeypot
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      posthog?.capture("contact_form_submit");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2.5 font-body text-sm text-[#F1F4F0] placeholder:text-[#8A968F] focus:border-accent/70 focus:bg-white/[0.06] outline-none transition-colors";
  const labelClass =
    "mono text-[11px] uppercase tracking-[0.08em] text-[#8A968F]";

  return (
    <section>
      <div className="rounded-2xl bg-foreground text-[#FCFCFA] p-8 sm:p-10">
        <h2 className="font-heading font-extrabold text-[26px] sm:text-3xl tracking-[-0.01em]">
          Hiring your first product person?
        </h2>
        <p className="font-body text-[#B9C4BD] leading-relaxed mt-2.5 max-w-[52ch]">
          Send me your hardest current product problem. Within one week I will come back with
          something built. Not a document.
        </p>

        {status === "sent" ? (
          <div className="mt-8 rounded-xl border border-white/12 bg-white/[0.04] p-6">
            <p className="font-heading font-bold text-[#F1F4F0]">Message sent.</p>
            <p className="font-body text-sm text-[#B9C4BD] mt-1.5">
              I read everything myself. You&apos;ll hear back within a day or two.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input id="name" name="name" type="text" required maxLength={200} className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  Email
                </label>
                <input id="email" name="email" type="email" required maxLength={200} className={fieldClass} />
              </div>
            </div>
            <div>
              <label htmlFor="message" className={labelClass}>
                Your hardest current product problem
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                maxLength={5000}
                className={`${fieldClass} resize-y`}
              />
            </div>
            {/* Honeypot — hidden from humans */}
            <div className="absolute left-[-9999px] top-auto" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full inline-flex justify-center items-center bg-[#FCFCFA] hover:bg-[#E8EAE6] disabled:opacity-60 text-foreground font-heading font-semibold text-sm px-6 py-3 rounded-lg transition-colors duration-200"
            >
              {status === "sending" ? "Sending…" : "Send me a problem"}
            </button>
            {status === "error" && (
              <p className="font-body text-sm text-[#F6A6A6] text-center">
                Something went wrong. Try again, or reach me on LinkedIn below.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
