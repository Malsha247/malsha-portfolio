"use client";

import { useEffect, useMemo, useState } from "react";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

type GitHubData = {
  total: number;
  publicRepos: number | null;
  contributions: ContributionDay[];
};

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function buildFallbackYear(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

export default function GitHubActivity() {
  const [data, setData] = useState<GitHubData>(() => ({
    total: 0,
    publicRepos: null,
    contributions: buildFallbackYear(),
  }));
  const [hovered, setHovered] = useState<ContributionDay | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadGitHub() {
      try {
        const [contribRes, userRes] = await Promise.all([
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${profile.handle}?y=last`
          ),
          fetch(`https://api.github.com/users/${profile.handle}`),
        ]);

        let total = 0;
        let contributions: ContributionDay[] = [];
        let publicRepos: number | null = null;

        if (contribRes.ok) {
          const json = (await contribRes.json()) as {
            total?: { lastYear?: number };
            contributions?: ContributionDay[];
          };
          total = json.total?.lastYear ?? 0;
          if (Array.isArray(json.contributions) && json.contributions.length > 0) {
            contributions = json.contributions;
          }
        }

        if (userRes.ok) {
          const user = (await userRes.json()) as { public_repos?: number };
          publicRepos = user.public_repos ?? null;
        }

        if (active && contributions.length > 0) {
          setData({ total, publicRepos, contributions });
          setLoaded(true);
        }
      } catch {
        // Keep fallback grid if offline
      }
    }

    loadGitHub();
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => {
    const days = data.contributions;
    if (days.length === 0) return [];

    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const leadingEmpty = firstDate.getDay();
    const padded: Array<ContributionDay | null> = [
      ...new Array<null>(leadingEmpty).fill(null),
      ...days,
    ];

    const grouped: Array<Array<ContributionDay | null>> = [];
    for (let i = 0; i < padded.length; i += 7) {
      grouped.push(padded.slice(i, i + 7));
    }
    return grouped;
  }, [data.contributions]);

  const monthLabels = useMemo(() => {
    const labels: Array<{ weekIndex: number; label: string }> = [];
    let lastMonth = -1;
    let lastLabelWeek = -4;

    weeks.forEach((week, weekIndex) => {
      const firstDay = week.find((d) => d !== null);
      if (!firstDay) return;
      const month = new Date(`${firstDay.date}T00:00:00`).getMonth();
      if (month !== lastMonth) {
        if (weekIndex - lastLabelWeek >= 3) {
          labels.push({ weekIndex, label: MONTHS[month] });
          lastLabelWeek = weekIndex;
        }
        lastMonth = month;
      }
    });

    return labels;
  }, [weeks]);

  const getLevelClass = (level: number) => {
    switch (level) {
      case 1:
        return "bg-[var(--accent)]/25";
      case 2:
        return "bg-[var(--accent)]/50";
      case 3:
        return "bg-[var(--accent)]/75";
      case 4:
        return "bg-[var(--accent)]";
      default:
        return "bg-[var(--bg-subtle)]";
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--line-strong)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--bg)]">
            <FaGithub className="size-3.5 text-[var(--fg)]" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-[var(--fg)]">
                GitHub Contributions
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                @{profile.handle}
              </span>
            </div>
            <p className="font-mono text-[11px] text-[var(--fg-muted)]">
              {loaded
                ? `${data.total.toLocaleString()} contributions in the last year`
                : "Loading yearly contributions..."}
              {data.publicRepos !== null ? ` · ${data.publicRepos} repos` : ""}
            </p>
          </div>
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--accent)] transition-colors hover:border-[var(--accent)]/50"
        >
          View GitHub
          <FaArrowUpRightFromSquare className="size-2.5" aria-hidden="true" />
        </a>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[600px]">
          <div className="mb-1.5 flex pl-7 font-mono text-[10px] text-[var(--fg-muted)]">
            {weeks.map((_, weekIndex) => {
              const found = monthLabels.find((m) => m.weekIndex === weekIndex);
              return (
                <div key={weekIndex} className="w-[11px] shrink-0">
                  {found ? found.label : ""}
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-1.5">
            <div className="grid grid-rows-7 gap-[2px] pr-1 font-mono text-[9px] leading-[9px] text-[var(--fg-muted)]">
              <span className="h-[9px]" />
              <span className="h-[9px]">Mon</span>
              <span className="h-[9px]" />
              <span className="h-[9px]">Wed</span>
              <span className="h-[9px]" />
              <span className="h-[9px]">Fri</span>
              <span className="h-[9px]" />
            </div>

            <div
              className="flex gap-[2px]"
              aria-label="Full year GitHub contribution calendar"
            >
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-rows-7 gap-[2px]">
                  {week.map((day, dayIndex) =>
                    day ? (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setHovered(day)}
                        onFocus={() => setHovered(day)}
                        onMouseLeave={() => setHovered(null)}
                        aria-label={`${day.count} contributions on ${day.date}`}
                        title={`${day.count} contribution${
                          day.count === 1 ? "" : "s"
                        } on ${day.date}`}
                        className={`size-[9px] rounded-[2px] transition-transform hover:scale-125 focus:outline-none ${getLevelClass(
                          day.level
                        )}`}
                      />
                    ) : (
                      <span
                        key={`empty-${weekIndex}-${dayIndex}`}
                        className="size-[9px]"
                      />
                    )
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--fg-muted)]">
        <span>
          {hovered
            ? `${hovered.count} contribution${
                hovered.count === 1 ? "" : "s"
              } on ${hovered.date}`
            : "Hover any square to inspect daily commits"}
        </span>

        <div className="flex items-center gap-1">
          <span>Less</span>
          <span className="size-2.5 rounded-[2px] bg-[var(--bg-subtle)]" />
          <span className="size-2.5 rounded-[2px] bg-[var(--accent)]/25" />
          <span className="size-2.5 rounded-[2px] bg-[var(--accent)]/50" />
          <span className="size-2.5 rounded-[2px] bg-[var(--accent)]/75" />
          <span className="size-2.5 rounded-[2px] bg-[var(--accent)]" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
