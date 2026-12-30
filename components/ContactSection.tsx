"use client";

import { useState } from "react";
import {
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPhoneAlt,
} from "react-icons/fa";
import { profile } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="contact" className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight text-[var(--fg)]">
          Get in Touch
        </h2>
        <p className="text-xs text-[var(--fg-muted)]">
          Open to software development, QA engineering, and internship roles
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
          <div>
            <p className="text-sm font-medium text-[var(--fg)]">
              Let&apos;s build something reliable together.
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--fg-muted)]">
              {profile.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--line-strong)]"
            >
              {copied ? (
                <>
                  <FaCheck className="size-3 text-[var(--accent)]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <FaCopy className="size-3 text-[var(--fg-muted)]" aria-hidden="true" />
                  Copy email
                </>
              )}
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[#06211e] transition-opacity hover:opacity-90"
            >
              <FaEnvelope className="size-3" aria-hidden="true" />
              Email me
            </a>
          </div>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <a
            href={profile.phoneHref}
            className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-xs transition-colors hover:border-[var(--line-strong)]"
          >
            <FaPhoneAlt className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <div className="text-[var(--fg-muted)]">Phone</div>
              <div className="font-mono text-[var(--fg)]">{profile.phone}</div>
            </div>
          </a>

          <a
            href={profile.resumeUrl}
            download="Malsha-Resume.pdf"
            className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-xs transition-colors hover:border-[var(--line-strong)]"
          >
            <FaDownload className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <div className="text-[var(--fg-muted)]">Resume</div>
              <div className="font-medium text-[var(--fg)]">Download PDF</div>
            </div>
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-xs transition-colors hover:border-[var(--line-strong)]"
          >
            <FaLinkedinIn className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <div className="text-[var(--fg-muted)]">LinkedIn</div>
              <div className="font-medium text-[var(--fg)]">Malsha Prabhasara</div>
            </div>
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3 text-xs transition-colors hover:border-[var(--line-strong)]"
          >
            <FaGithub className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
            <div>
              <div className="text-[var(--fg-muted)]">GitHub</div>
              <div className="font-mono text-[var(--fg)]">@{profile.handle}</div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
