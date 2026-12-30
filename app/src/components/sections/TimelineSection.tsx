import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import type { ExperienceItem } from '@/data/types';

const CATEGORY_META: Record<ExperienceItem['type'], { label: string; className: string }> = {
  experience: {
    label: 'EXP',
    className: 'border-border-hairline bg-bg-elevated text-text-dark-primary',
  },
  achievement: {
    label: 'AWARD',
    className: 'border-accent-primary/50 bg-accent-primary/12 text-accent-primary',
  },
  certification: {
    label: 'CERT',
    className: 'border-border-hairline bg-bg-elevated text-text-dark-muted',
  },
};

export function TimelineSection() {
  const { profile, timeline, devDiary } = portfolio;
  const recentLogs = devDiary.slice(0, 3);
  const githubProfileUrl = `https://github.com/${profile.github}`;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-bg-dark text-text-dark-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.18em] text-text-dark-muted uppercase">
              04 / EXPERIENCE &amp; ACHIEVEMENTS
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl font-bold tracking-tight text-text-dark-primary sm:text-5xl"
            >
              Track Record &amp; Momentum
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2.5 border border-border-hairline bg-bg-elevated px-3.5 py-2 font-mono text-xs text-text-dark-primary">
            <span className="h-2 w-2 rounded-full bg-accent-primary" aria-hidden="true" />
            <span>Graduating {profile.graduationTarget} · CIT-U</span>
          </div>
        </div>

        {/* Structured Tabular Timeline */}
        <div className="w-full">
          {/* Desktop Column Headers */}
          <div
            className="hidden grid-cols-12 gap-6 pb-3 font-mono text-[11px] tracking-[0.16em] text-text-dark-muted uppercase md:grid"
            aria-hidden="true"
          >
            <div className="col-span-3">Date</div>
            <div className="col-span-5">Role / Competition</div>
            <div className="col-span-4 text-right">Outcome / Organization</div>
          </div>

          <ol className="divide-y divide-border-hairline border-y border-border-hairline">
            {timeline.map((item) => {
              const badge = CATEGORY_META[item.type];
              return (
                <li
                  key={item.id}
                  className="group grid grid-cols-1 gap-3 py-5 transition-colors duration-150 hover:bg-bg-elevated/60 md:grid-cols-12 md:items-start md:gap-6 md:px-3"
                >
                  {/* Column 1: Date + Category Pill */}
                  <div className="flex items-center justify-between gap-3 md:col-span-3 md:flex-col md:items-start md:justify-start md:gap-2">
                    <span className="font-mono text-xs tracking-wide text-text-dark-muted">
                      {item.period}
                    </span>
                    <span
                      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>

                  {/* Column 2: Role / Competition + Lead Highlight */}
                  <div className="space-y-1.5 md:col-span-5">
                    <h3 className="font-display text-lg font-semibold leading-snug text-text-dark-primary">
                      {item.role}
                    </h3>
                    {item.highlights[0] && (
                      <p className="text-sm leading-relaxed text-text-dark-muted">
                        {item.highlights[0]}
                      </p>
                    )}
                  </div>

                  {/* Column 3: Outcome / Organization */}
                  <div className="flex flex-col gap-1 md:col-span-4 md:items-end md:text-right">
                    <span
                      className={`text-sm font-medium ${
                        item.type === 'achievement'
                          ? 'text-accent-primary'
                          : 'text-text-dark-primary'
                      }`}
                    >
                      {item.outcome}
                    </span>
                    <span className="font-mono text-xs text-text-dark-muted">
                      {item.organization}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Live Dev-Diary Activity Strip */}
        <div className="mt-12 border border-border-hairline bg-bg-elevated sm:mt-14">
          <div className="flex flex-col justify-between gap-2 border-b border-border-hairline px-4 py-3 sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] text-text-dark-primary uppercase">
              <GitCommitHorizontal className="h-4 w-4 text-accent-primary" aria-hidden="true" />
              <span>DEV-DIARY // RECENT ACTIVITY</span>
            </div>

            <a
              href={githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs text-text-dark-muted transition-colors duration-150 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
            >
              <span>github.com/{profile.github}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <ul className="divide-y divide-border-hairline">
            {recentLogs.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1.5 px-4 py-3.5 text-sm sm:px-6 md:flex-row md:items-center md:gap-4"
              >
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs md:shrink-0">
                  <span className="text-accent-primary">{entry.hash}</span>
                  <span className="text-text-dark-muted">{entry.date}</span>
                  <span className="border border-border-hairline bg-bg-dark px-2 py-0.5 text-[11px] text-text-dark-muted">
                    {entry.repo}
                  </span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-text-dark-primary md:truncate">
                  {entry.message}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
