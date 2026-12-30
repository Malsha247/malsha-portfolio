import type { Metadata } from "next";
import type { IconType } from "react-icons";
import {
  FaCode,
  FaEnvelope,
  FaFileExcel,
  FaFilePowerpoint,
  FaFileWord,
  FaJava,
  FaTools,
} from "react-icons/fa";
import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import PageShell from "@/components/PageShell";
import { skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technologies, programming languages, and QA tools used by Malsha Prabhasara.",
};

const skillIconMap: Record<string, IconType> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  PHP: SiPhp,
  MySQL: SiMysql,
  PostgreSQL: SiPostgresql,
  Prisma: SiPrisma,
  Java: FaJava,
  Python: SiPython,
  "C#": FaCode,
  Kotlin: SiKotlin,
  Playwright: FaTools,
  Postman: SiPostman,
  Git: SiGit,
  GitHub: SiGithub,
  Word: FaFileWord,
  Excel: FaFileExcel,
  PowerPoint: FaFilePowerpoint,
  Outlook: FaEnvelope,
};

export default function SkillsPage() {
  return (
    <PageShell backHref="/">
      <section className="animate-enter space-y-5">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            Skills &amp; Tools
          </h1>
          <p className="text-xs text-[var(--fg-muted)]">
            Technologies I use to design, build, and test software
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4"
            >
              <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {group.title}
              </h2>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {group.items.map((skill) => {
                  const SkillIcon = skillIconMap[skill] ?? FaCode;
                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--fg)]"
                    >
                      <SkillIcon
                        className="size-3 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
