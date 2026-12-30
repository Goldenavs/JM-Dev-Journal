import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolio } from '@/data/portfolio';
import type { AchievementCategory } from '@/data/types';

type FilterTab = 'all' | AchievementCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'certificates', label: 'Certificates' },
];

const CATEGORY_SECTIONS: {
  id: AchievementCategory;
  index: string;
  label: string;
}[] = [
  { id: 'hackathons', index: '01', label: 'Hackathons' },
  { id: 'competitions', index: '02', label: 'Competitions' },
  { id: 'certificates', index: '03', label: 'Certificates' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const { achievements } = portfolio;

  const visibleGroups = CATEGORY_SECTIONS.filter(
    (group) => activeTab === 'all' || group.id === activeTab,
  )
    .map((group) => ({
      ...group,
      items: achievements.filter((item) => item.category === group.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="bg-transparent py-20 text-text-dark-primary sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-12 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.18em] text-text-dark-muted uppercase">
              03 / ACHIEVEMENTS
            </p>
            <h2
              id="achievements-heading"
              className="font-display text-3xl font-bold tracking-tight text-text-dark-primary sm:text-5xl"
            >
              Recognition &amp; Credentials
            </h2>
          </div>

          {/* Interactive layoutId Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter achievements by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 border border-border-hairline bg-bg-dark/70 p-1 backdrop-blur-sm"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative min-h-11 cursor-pointer px-4 py-2 font-mono text-xs tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary ${
                    isActive ? 'text-bg-dark' : 'text-text-dark-muted hover:text-text-dark-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="achievements-active-tab"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-text-dark-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grouped Category Lists */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="space-y-12"
          >
            {visibleGroups.map((group) => (
              <div key={group.id} className="space-y-4">
                {/* Subsection Heading */}
                <div className="flex items-baseline justify-between border-b border-border-hairline pb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent-primary">{group.index}</span>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-text-dark-primary sm:text-2xl">
                      {group.label}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-text-dark-muted">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Tabular Rows */}
                <ol className="divide-y divide-border-hairline border-b border-border-hairline bg-bg-dark/45 backdrop-blur-[2px]">
                  {group.items.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.36,
                        delay: idx * 0.05,
                        ease: EASE_OUT_EXPO,
                      }}
                      whileHover={{ x: 4 }}
                      className="group grid grid-cols-1 gap-2.5 px-3 py-5 transition-colors duration-150 hover:bg-bg-elevated/75 md:grid-cols-12 md:items-start md:gap-6 md:px-4"
                    >
                      {/* Year */}
                      <div className="font-mono text-xs tracking-wide text-text-dark-muted md:col-span-2 md:pt-1">
                        {item.year}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-1.5 md:col-span-6">
                        <h4 className="font-display text-lg font-semibold leading-snug text-text-dark-primary transition-colors duration-150 group-hover:text-accent-hover">
                          {item.title}
                        </h4>
                        {item.description && (
                          <p className="text-sm leading-relaxed text-text-dark-muted">
                            {item.description}
                          </p>
                        )}
                      </div>

                      {/* Result & Organization */}
                      <div className="flex flex-col gap-1 md:col-span-4 md:items-end md:text-right">
                        <span className="text-sm font-medium text-accent-primary">
                          {item.result}
                        </span>
                        <span className="font-mono text-xs text-text-dark-muted">
                          {item.organization}
                        </span>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
