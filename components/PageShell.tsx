import Link from "next/link";
import type { ReactNode } from "react";
import { FaArrowLeft, FaMapMarkerAlt } from "react-icons/fa";
import CommandDock from "@/components/CommandDock";
import { profile } from "@/data/portfolio";

type PageShellProps = {
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
};

export default function PageShell({
  children,
  backHref,
  backLabel = "Back to home",
}: PageShellProps) {
  return (
    <>
      <main className="mx-auto w-full max-w-[740px] px-5 pb-28 pt-10 sm:pt-14">
        <div className="mb-8 flex items-center justify-between border-b border-[var(--line)] pb-4 font-mono text-xs text-[var(--fg-muted)]">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-[var(--fg)] transition-opacity hover:opacity-80"
            >
              <span className="flex size-6 items-center justify-center rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[11px] font-semibold text-[var(--accent)]">
                MP
              </span>
              <span>malsha.dev</span>
            </Link>

            {backHref && (
              <Link
                href={backHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--fg)]"
              >
                <FaArrowLeft className="size-2.5" aria-hidden="true" />
                {backLabel}
              </Link>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5">
            <FaMapMarkerAlt
              className="size-3 text-[var(--accent)]"
              aria-hidden="true"
            />
            Sri Lanka
          </span>
        </div>

        {children}

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-6 font-mono text-xs text-[var(--fg-muted)]">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Press T to switch theme</span>
        </footer>
      </main>

      <CommandDock />
    </>
  );
}
