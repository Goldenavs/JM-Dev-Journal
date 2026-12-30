import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

export function AboutSection() {
  const { profile, lore } = portfolio;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 scroll-mt-20 bg-bg-paper py-20 text-text-paper-primary md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="mb-12 md:mb-16"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary">
            02 / ABOUT
          </p>
          <h2
            id="about-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-text-paper-primary sm:text-4xl md:text-5xl"
          >
            Engineering Across Hardware &amp; Software.
          </h2>
        </motion.header>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Cutout Portrait Placeholder + Offset Backdrop */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0">
              {/* Offset rounded burnt-orange geometric backdrop */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: -12, y: 16, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
                className="absolute inset-x-4 bottom-0 top-8 rounded-[2rem] bg-accent-primary"
              />

              {/* 3:4 Editorial Cutout Portrait Frame */}
              <motion.div
                role="img"
                aria-label={`Portrait placeholder for ${profile.name}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.75rem] border border-text-paper-primary/20 bg-bg-paper/80 backdrop-blur-[2px]"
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
                      className="flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-text-paper-primary/30 bg-bg-paper/85"
                    >
                      <span className="font-display text-2xl font-bold tracking-tight text-text-paper-primary">
                        JM
                      </span>
                    </div>
                    <p className="border-y border-text-paper-primary/20 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-text-paper-primary">
                      PORTRAIT SLOT · CUTOUT PNG
                    </p>
                  </div>

                  <p className="font-mono text-[11px] tracking-wide text-text-paper-muted">
                    TRANSPARENT CUTOUT · 900×1200
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Clean Understated Location Metadata */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.4, delay: 0.16, ease: EASE_EDITORIAL }}
              className="mx-auto mt-6 flex max-w-sm items-center gap-2.5 border-t border-text-paper-primary/15 pt-4 lg:mx-0"
            >
              <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent-primary" />
              <span className="font-mono text-xs tracking-wide text-text-paper-muted">
                {profile.location}
              </span>
            </motion.div>
          </div>

          {/* Right Column: Concise Narrative Bio */}
          <div className="lg:col-span-7 lg:pt-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: 0.06, ease: EASE_EDITORIAL }}
              className="border-b border-text-paper-primary/15 pb-6"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-text-paper-primary sm:text-3xl">
                {profile.name}
              </p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-text-paper-muted">
                {profile.headline}
              </p>
            </motion.div>

            <div className="mt-6 space-y-5">
              {profile.bio.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: 0.12 + index * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="max-w-[65ch] text-base leading-relaxed text-text-paper-primary/90 sm:text-[1.0625rem]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Beyond Code / Lore Strip */}
        <div className="mt-16 border-t border-text-paper-primary/15 pt-10 md:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
            className="mb-6 flex items-baseline justify-between gap-4"
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-text-paper-muted">
              BEYOND CODE // LORE
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-paper-muted">
              0{lore.length} NOTES
            </span>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {lore.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.4,
                  delay: index * 0.07,
                  ease: EASE_EDITORIAL,
                  y: { duration: 0.18, ease: EASE_EDITORIAL },
                }}
                className="flex flex-col justify-between rounded-sm border border-text-paper-primary/15 bg-bg-paper p-5 transition-colors duration-150 hover:border-text-paper-primary/35"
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
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
