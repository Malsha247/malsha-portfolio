import Image from "next/image";
import Link from "next/link";
import {
  FaArrowDown,
  FaArrowRight,
  FaBriefcase,
  FaCode,
  FaGraduationCap,
  FaTools,
} from "react-icons/fa";
import GitHubActivity from "@/components/GitHubActivity";
import PageShell from "@/components/PageShell";
import {
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from "@/data/portfolio";
import { siteUrl } from "./siteConfig";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      url: siteUrl,
      jobTitle: profile.role,
      description:
        "A software developer and QA engineer building modern web applications and testing reliable digital experiences.",
      image: new URL("/profile%20(2).png", siteUrl).toString(),
      sameAs: [profile.github, profile.linkedin],
      knowsAbout: [
        "Web development",
        "Software quality assurance",
        "Next.js",
        "React",
        "TypeScript",
        "Playwright",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: `${profile.name} | Portfolio`,
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

const exploreCards = [
  {
    title: "Projects",
    subtitle: "Things I've built",
    count: String(projects.length).padStart(2, "0"),
    href: "/projects",
    icon: FaCode,
  },
  {
    title: "Experience",
    subtitle: "Internships & work",
    count: String(experiences.length).padStart(2, "0"),
    href: "/experience",
    icon: FaBriefcase,
  },
  {
    title: "Education",
    subtitle: "Academic background",
    count: String(education.length).padStart(2, "0"),
    href: "/education",
    icon: FaGraduationCap,
  },
  {
    title: "Skills",
    subtitle: "Stack & QA tools",
    count: String(skillGroups.length).padStart(2, "0"),
    href: "/skills",
    icon: FaTools,
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <PageShell>
        {/* Hero / Intro Card */}
        <section className="animate-enter rounded-3xl border border-[var(--line)] bg-[var(--bg-elevated)] p-6 sm:p-7">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--bg)]">
                <Image
                  src={profile.avatar}
                  alt={profile.name}
                  fill
                  sizes="64px"
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div>
                <h1 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                  {profile.name}
                </h1>
                <p className="text-xs text-[var(--fg-muted)]">{profile.role}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                    Full-Stack Dev
                  </span>
                  <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                    QA Engineering
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-[11px] font-medium text-[var(--fg-muted)]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[var(--accent)]" />
              </span>
              {profile.availability}
            </div>
          </header>

          <div className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--fg-muted)]">
            <p>
              I&apos;m a{" "}
              <span className="font-medium text-[var(--fg)]">
                Full Stack Developer Intern
              </span>{" "}
              at the{" "}
              <span className="font-medium text-[var(--fg)]">
                Ministry of Transport, Highways and Urban Development
              </span>{" "}
              in Pelawatta, where I build and maintain web applications. Previously
              I completed a one-year internship as a Draughtsman at the{" "}
              <span className="font-medium text-[var(--fg)]">
                Irrigation Department
              </span>{" "}
              in Monaragala.
            </p>
            <p>
              I&apos;m pursuing a{" "}
              <span className="font-medium text-[var(--fg)]">
                Bachelor of Information Technology (BIT)
              </span>{" "}
              at the{" "}
              <span className="font-medium text-[var(--fg)]">
                University of Moratuwa
              </span>
              , focusing on full-stack web development with Next.js, TypeScript,
              and Prisma alongside software quality assurance with Playwright and
              Postman.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--line)] pt-5">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#06211e] transition-opacity hover:opacity-90"
            >
              View Projects
              <FaArrowRight className="size-3" aria-hidden="true" />
            </Link>
            <a
              href={profile.resumeUrl}
              download="Malsha-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
            >
              Download CV
              <FaArrowDown
                className="size-3 text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>

        {/* Explore Grid */}
        <section aria-label="Explore sections" className="mt-10 space-y-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Explore
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {exploreCards.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/60"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      className="size-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-[var(--fg-muted)] transition-colors group-hover:text-[var(--accent)]">
                      {card.count}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="text-sm font-semibold text-[var(--fg)]">
                      {card.title}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--fg-muted)]">
                      {card.subtitle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* GitHub Activity (Full Year) */}
        <section aria-label="GitHub activity" className="mt-10">
          <GitHubActivity />
        </section>
      </PageShell>
    </>
  );
}
