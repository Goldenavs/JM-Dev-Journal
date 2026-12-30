import { GraduationCap, MapPin } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

export function AboutSection() {
  const { profile, lore } = portfolio;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-bg-paper text-text-paper-primary py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <header className="mb-12 md:mb-16">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary">
            02 / ABOUT
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-text-paper-primary sm:text-4xl md:text-5xl"
          >
            Engineering Across Hardware &amp; Software.
          </h2>
        </header>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Cutout Portrait Placeholder + Metadata */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0">
              {/* Rounded burnt-orange geometric backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 bottom-0 top-8 rounded-[2rem] bg-accent-primary"
              />

              {/* 3:4 Editorial Cutout Portrait Frame */}
              <div
                role="img"
                aria-label={`Portrait placeholder for ${profile.name}`}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] border border-text-paper-primary/20 bg-bg-paper/75 backdrop-blur-[2px]"
              >
                {/* Subtle registration corner ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-text-paper-primary/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-text-paper-primary/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-text-paper-primary/40"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-text-paper-primary/40"
                />

                {/* Minimal silhouette frame & crisp mono slot label */}
                <div className="flex h-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-text-paper-muted">
                    <span>3:4 FRAME</span>
                    <span>{profile.handle}</span>
                  </div>

                  <div className="flex flex-col items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-text-paper-primary/30 bg-bg-paper/80"
                    >
                      <span className="font-display text-2xl font-bold tracking-tight text-text-paper-primary">
                        JM
                      </span>
                    </div>
                    <div className="rounded-full border border-text-paper-primary/20 bg-bg-paper/90 px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-paper-primary">
                      PORTRAIT SLOT · CUTOUT PNG
                    </div>
                  </div>

                  <p className="font-mono text-[11px] tracking-wide text-text-paper-muted">
                    TRANSPARENT CUTOUT · 900×1200 RECOMMENDED
                  </p>
                </div>
              </div>
            </div>

            {/* Location & Graduation Metadata */}
            <dl className="mx-auto mt-6 grid max-w-sm grid-cols-1 gap-3 border-t border-text-paper-primary/15 pt-5 lg:mx-0">
              <div className="flex items-start gap-3">
                <dt className="sr-only">Location</dt>
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary"
                />
                <dd className="font-mono text-xs leading-relaxed text-text-paper-primary">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-start gap-3">
                <dt className="sr-only">Education and Graduation</dt>
                <GraduationCap
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary"
                />
                <dd className="font-mono text-xs leading-relaxed text-text-paper-muted">
                  {profile.education}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Concise Narrative Bio */}
          <div className="lg:col-span-7 lg:pt-2">
            <div className="border-b border-text-paper-primary/15 pb-6">
              <p className="font-display text-2xl font-bold tracking-tight text-text-paper-primary sm:text-3xl">
                {profile.name}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-text-paper-muted">
                {profile.headline}
              </p>
            </div>

            <div className="mt-6 space-y-5">
              {profile.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-[65ch] text-base leading-relaxed text-text-paper-primary/90 sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Compact Editorial Status Strip */}
            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-text-paper-primary/15 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-paper-muted">
                  Graduation Target
                </p>
                <p className="mt-1 font-display text-lg font-bold text-text-paper-primary">
                  Expected {profile.graduationTarget}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-paper-muted">
                  GitHub Handle
                </p>
                <p className="mt-1 font-mono text-sm font-medium text-text-paper-primary">
                  @{profile.github}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Beyond Code / Lore Strip */}
        <div className="mt-16 border-t border-text-paper-primary/15 pt-10 md:mt-20">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-text-paper-muted">
              BEYOND CODE // LORE
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-paper-muted">
              0{lore.length} NOTES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {lore.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-sm border border-text-paper-primary/15 bg-bg-paper p-5"
              >
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-primary">
                    {item.tag}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-text-paper-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-paper-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
