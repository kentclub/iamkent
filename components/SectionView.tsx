"use client";

import { ReactNode, useEffect, useRef } from "react";
import { usePostHog } from "posthog-js/react";

interface SectionViewProps {
  id: string;
  children: ReactNode;
  className?: string;
}

/** Wraps a section, fires a `section_viewed` PostHog event once per session. */
export default function SectionView({ id, children, className = "" }: SectionViewProps) {
  const ref = useRef<HTMLDivElement>(null);
  const posthog = usePostHog();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const key = `sv_${id}`;
    if (typeof window !== "undefined" && sessionStorage.getItem(key)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          try {
            sessionStorage.setItem(key, "1");
          } catch {
            // ignore storage errors
          }
          posthog?.capture("section_viewed", { section: id });
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, posthog]);

  return (
    <div ref={ref} id={id} className={`scroll-mt-24 ${className}`}>
      {children}
    </div>
  );
}
