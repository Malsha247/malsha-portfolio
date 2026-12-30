import type { Metadata } from "next";
import { FaCalendarAlt, FaUniversity } from "react-icons/fa";
import PageShell from "@/components/PageShell";
import { education } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background and qualifications of Malsha Prabhasara.",
};

export default function EducationPage() {
  return (
    <PageShell backHref="/">
      <section className="animate-enter space-y-5">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            Education
          </h1>
          <p className="text-xs text-[var(--fg-muted)]">
            Academic qualifications and continuous learning
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {education.map((item, index) => (
            <article
              key={`${item.institute}-${item.qualification}`}
              className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--line-strong)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                    <FaCalendarAlt className="size-2.5" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <h2 className="mt-3 text-[15px] font-semibold text-[var(--fg)]">
                  {item.qualification}
                </h2>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--fg-muted)]">
                  <FaUniversity className="size-3" aria-hidden="true" />
                  {item.institute}
                </p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--fg-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
