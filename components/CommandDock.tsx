"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const STORAGE_KEY = "malsha-portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";

const navItems = [
  { key: "H", label: "Home", href: "/" },
  { key: "P", label: "Projects", href: "/projects" },
  { key: "W", label: "Work", href: "/experience" },
  { key: "E", label: "Education", href: "/education" },
  { key: "S", label: "Skills", href: "/skills" },
  { key: "C", label: "Contact", href: "/contact" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): "dark" | "light" {
  return "dark";
}

function toggleGlobalTheme() {
  const current = getThemeSnapshot();
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  window.dispatchEvent(new Event(THEME_EVENT));
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage write failures
  }
}

export default function CommandDock() {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const [colomboTime, setColomboTime] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setColomboTime(formatted);
      } catch {
        setColomboTime("--:--:--");
      }
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const pressed = event.key.toUpperCase();
      if (pressed === "T") {
        event.preventDefault();
        toggleGlobalTheme();
        return;
      }

      const match = navItems.find((item) => item.key === pressed);
      if (match) {
        event.preventDefault();
        router.push(match.href);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit max-w-[calc(100vw-1.5rem)] items-center gap-1 overflow-x-auto rounded-2xl border border-[var(--line-strong)] bg-[var(--bg-elevated)]/90 px-2.5 py-1.5 shadow-xl backdrop-blur-md"
    >
      <div className="hidden items-center gap-1.5 border-r border-[var(--line)] pr-2.5 font-mono text-[11px] text-[var(--fg-muted)] sm:flex">
        <span className="inline-block size-1.5 rounded-full bg-[var(--accent)]" />
        <span className="tabular-nums">{colomboTime}</span>
        <span>LK</span>
      </div>

      <div className="flex items-center gap-0.5">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`group flex items-center gap-1.5 rounded-xl px-2 py-1 text-xs transition-colors ${
                isActive
                  ? "bg-[var(--accent-soft)] font-medium text-[var(--accent)]"
                  : "text-[var(--fg-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              }`}
            >
              <kbd
                className={`hidden rounded border px-1 py-0.5 font-mono text-[10px] leading-none transition-colors md:inline-block ${
                  isActive
                    ? "border-[var(--accent)]/40 bg-[var(--bg)] text-[var(--accent)]"
                    : "border-[var(--line)] bg-[var(--bg)] text-[var(--fg-muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                }`}
              >
                {item.key}
              </kbd>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={toggleGlobalTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title="Toggle theme (T)"
        className="ml-1 flex items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)]"
      >
        {theme === "dark" ? (
          <FaSun className="size-3 text-[var(--accent-warm)]" aria-hidden="true" />
        ) : (
          <FaMoon className="size-3 text-[var(--accent)]" aria-hidden="true" />
        )}
        <kbd className="hidden font-mono text-[10px] text-[var(--fg-muted)] md:inline">
          T
        </kbd>
      </button>
    </nav>
  );
}
