import { type FormEvent, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileDown, Sparkles } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export interface HeroSectionProps {
  onOpenAskJM: (initialPrompt?: string) => void;
}

export function HeroSection({ onOpenAskJM }: HeroSectionProps) {
  const [query, setQuery] = useState('');

  const { profile, starterPrompts } = portfolio;
  const githubLink = profile.socials.find((s) => s.label.toLowerCase() === 'github');
  const linkedinLink = profile.socials.find((s) => s.label.toLowerCase() === 'linkedin');
  const locationTag = profile.location.replace(/Philippines/i, 'PH').toUpperCase();

  const handlePromptSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    onOpenAskJM(trimmed.length > 0 ? trimmed : undefined);
    setQuery('');
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-bg-dark pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Ultra-faint geometric schematic grid & IDE corner silhouette (8-10% opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.09]"
      >
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="hero-schematic-grid" width="64" height="64" patternUnits="userSpaceOnUse">
              <path d="M 64 0 L 0 0 0 64" fill="none" stroke="#EDEDED" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-schematic-grid)" />
        </svg>

        {/* Subtle IDE / Hardware schematic corner frame on top-right */}
        <svg
          viewBox="0 0 420 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-6 right-4 hidden h-72 w-96 lg:block"
        >
          <rect x="16" y="16" width="388" height="288" stroke="#EDEDED" strokeWidth="1" />
          <line x1="16" y1="48" x2="404" y2="48" stroke="#EDEDED" strokeWidth="1" />
          <circle cx="34" cy="32" r="4" stroke="#EDEDED" strokeWidth="1" />
          <circle cx="50" cy="32" r="4" stroke="#EDEDED" strokeWidth="1" />
          <circle cx="66" cy="32" r="4" stroke="#EDEDED" strokeWidth="1" />
          <line x1="120" y1="48" x2="120" y2="304" stroke="#EDEDED" strokeWidth="1" />
          <rect x="148" y="80" width="144" height="10" stroke="#EDEDED" strokeWidth="1" />
          <rect x="148" y="106" width="212" height="10" stroke="#EDEDED" strokeWidth="1" />
          <rect x="148" y="132" width="176" height="10" stroke="#EDEDED" strokeWidth="1" />
          <path d="M148 190H240L264 214H360" stroke="#D95F2B" strokeWidth="1.5" />
          <circle cx="364" cy="214" r="4" fill="#D95F2B" />
          <path d="M16 16L4 16M16 16L16 4" stroke="#EDEDED" strokeWidth="1.2" />
          <path d="M404 304L416 304M404 304L404 316" stroke="#EDEDED" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Index Tag + Graduation Momentum Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-5">
          <p className="font-mono text-xs tracking-[0.14em] text-text-dark-muted uppercase">
            <span className="text-accent-primary">00</span> / ENGINEERING DOSSIER · {locationTag}
          </p>

          <span className="inline-flex items-center gap-2 rounded-sm border border-border-hairline bg-bg-elevated px-3 py-1 font-mono text-xs text-text-dark-primary">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
            <span>Graduating {profile.graduationTarget}</span>
          </span>
        </div>

        {/* Oversized Editorial Poster Cover Title */}
        <div className="mt-8 sm:mt-10">
          <h1 className="font-display text-[3.5rem] leading-[0.94] font-bold tracking-[-0.04em] text-text-dark-primary uppercase sm:text-7xl md:text-8xl lg:text-[6.75rem]">
            DEV JOURNAL <span className="text-accent-primary">2.0</span>
          </h1>

          {/* Crisp 1-2 line sub-headline from portfolio.profile */}
          <div className="mt-6 max-w-2xl space-y-2">
            <p className="font-mono text-xs tracking-[0.08em] text-text-dark-primary uppercase sm:text-sm">
              {profile.headline}
            </p>
            <p className="text-base leading-relaxed text-text-dark-muted sm:text-lg">
              {profile.subheadline}
            </p>
          </div>
        </div>

        {/* Primary Action Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex min-h-11 items-center gap-2 rounded-sm bg-accent-primary px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <span>View Selected Work</span>
            <ArrowDownRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-border-hairline bg-bg-elevated px-5 text-sm font-medium text-text-dark-primary transition-colors duration-150 hover:border-text-dark-muted/60 hover:bg-bg-elevated/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <FileDown className="h-4 w-4 text-accent-primary" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>

          <div className="flex items-center gap-2">
            {githubLink && (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.handle} on ${githubLink.label}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-hairline bg-bg-dark text-text-dark-muted transition-colors duration-150 hover:border-accent-primary hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            )}

            {linkedinLink && (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.handle} on ${linkedinLink.label}`}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border-hairline bg-bg-dark text-text-dark-muted transition-colors duration-150 hover:border-accent-primary hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Inline AI Prompt Bar */}
        <div className="mt-10 max-w-3xl">
          <form
            onSubmit={handlePromptSubmit}
            className="flex flex-col gap-2 rounded-sm border border-border-hairline bg-bg-elevated/90 p-2 transition-colors duration-150 hover:border-accent-primary focus-within:border-accent-primary sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-2.5">
              <Sparkles className="h-4 w-4 shrink-0 text-accent-primary" aria-hidden="true" />
              <label htmlFor="hero-ask-jm-input" className="sr-only">
                Ask JM&apos;s AI dossier a question
              </label>
              <input
                id="hero-ask-jm-input"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={`Ask anything about ${profile.handle}'s projects, internships, or stack...`}
                maxLength={300}
                className="min-h-11 w-full bg-transparent text-sm text-text-dark-primary placeholder:text-text-dark-muted focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 px-1 sm:px-0">
              <kbd className="hidden rounded border border-border-hairline bg-bg-dark px-2 py-1 font-mono text-[11px] text-text-dark-muted sm:inline-block">
                ⌘K
              </kbd>
              <button
                type="submit"
                className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm bg-bg-dark px-4 text-xs font-semibold text-text-dark-primary transition-colors duration-150 hover:bg-accent-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>Ask JM</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </form>

          {/* 3 Clickable Starter Prompt Chips */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] tracking-[0.08em] text-text-dark-muted uppercase">
              Try:
            </span>
            {starterPrompts.slice(0, 3).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onOpenAskJM(prompt)}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-sm border border-border-hairline bg-bg-dark px-3 text-left text-xs text-text-dark-muted transition-colors duration-150 hover:border-accent-primary hover:bg-bg-elevated hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
