"use client";

import { useState } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { projects, type ProjectCategory } from "@/data/portfolio";

const categories: ProjectCategory[] = ["All", "Full-Stack", "Mobile & Desktop"];

export default function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((project) => project.category === selected);

  return (
    <section id="projects" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-[var(--fg)]">
            Projects
          </h2>
          <p className="text-xs text-[var(--fg-muted)]">
            Selected personal and academic builds
          </p>
        </div>

        <div
          className="flex items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg-elevated)] p-1"
          role="tablist"
          aria-label="Filter projects"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selected === category}
              onClick={() => setSelected(category)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                selected === category
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((project, index) => (
          <article
            key={project.title}
            className="group relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/40"
          >
            <div className="absolute inset-y-0 left-0 w-0.5 bg-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[15px] font-semibold text-[var(--fg)]">
                    {project.title}
                  </h3>
                  <span className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
                    {project.category}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[var(--fg-muted)]">
                  {project.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--fg-muted)] transition-colors hover:border-[var(--line-strong)] hover:text-[var(--fg)]"
                  >
                    <FaGithub className="size-3.5" aria-hidden="true" />
                    Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-1.5 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
                  >
                    Live
                    <FaArrowUpRightFromSquare
                      className="size-2.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--line)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
