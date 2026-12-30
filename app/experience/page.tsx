import type { Metadata } from "next";
import { FaMapMarkerAlt, FaUniversity } from "react-icons/fa";
import PageShell from "@/components/PageShell";
import { experiences } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience and internships of Malsha Prabhasara in software development and engineering.",
};

export default function ExperiencePage() {
  return (
    <PageShell backHref="/">
      <section className="animate-enter space-y-5">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            Work Experience
          </h1>
          <p className="text-xs text-[var(--fg-muted)]">
            Practical experience in software engineering and technical drafting
          </p>
        </div>

        <div className="relative space-y-4 pl-6 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-[var(--line-strong)]">
          {experiences.map((item) => (
            <article
              key={`${item.organization}-${item.role}`}
              className="relative rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--line-strong)]"
            >
              <span
                className={`absolute -left-[22px] top-6 size-3 rounded-full border-2 border-[var(--bg)] ${
                  item.current
                    ? "bg-[var(--accent)] shadow-[0_0_0_3px_var(--accent-soft)]"
                    : "bg-[var(--fg-muted)]"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--fg)]">
                    {item.role}
                  </h2>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
                    <FaUniversity
                      className="size-3 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    {item.organization}
                  </p>
                </div>

                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    item.current
                      ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--line)] bg-[var(--bg)] text-[var(--fg-muted)]"
                  }`}
                >
                  {item.period}
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-3 font-mono text-[11px] text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1">
                  <FaMapMarkerAlt className="size-2.5" aria-hidden="true" />
                  {item.location}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
