import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import type { Project, ProjectCategory } from '@/data/types';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI', 'Embedded / IoT'];

function matchesCategory(project: Project, category: ProjectCategory): boolean {
  if (category === 'All') {
    return true;
  }
  return project.category.includes(category);
}

interface ProjectRowProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

function ProjectRow({ project, index, onSelect }: ProjectRowProps) {
  const isFlagshipOrAward =
    project.featured || /place|award|capstone|ojt|finalist/i.test(project.awardOrTag);

  return (
    <motion.button
      layout
      type="button"
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.2,
        delay: Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
        layout: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
      }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.995 }}
      className="group block w-full min-h-11 border border-border-hairline bg-bg-dark/65 p-6 text-left backdrop-blur-sm transition-colors duration-150 ease-out hover:border-text-dark-muted/40 hover:bg-bg-elevated/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary sm:p-7"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start md:gap-6">
        {/* 1. Mono Index */}
        <div className="flex items-center justify-between md:col-span-1 md:block">
          <span className="font-mono text-xs font-medium tracking-[0.16em] text-text-dark-muted">
            {project.index}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 text-text-dark-muted transition-transform duration-150 ease-out group-hover:translate-x-1 group-hover:text-accent-primary md:hidden"
          />
        </div>

        {/* 2. Title + 1-line outcome */}
        <div className="space-y-2 md:col-span-5">
          <h3 className="font-display text-xl font-semibold tracking-tight text-text-dark-primary transition-colors duration-150 ease-out group-hover:text-white sm:text-2xl">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-text-dark-muted">{project.oneLiner}</p>
        </div>

        {/* 3. 3–4 Core Tech Stack (minimal inline mono list) */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] tracking-tight text-text-dark-muted md:col-span-3 md:pt-1">
          {project.stack.slice(0, 4).map((tech, techIndex) => (
            <span key={tech} className="inline-flex items-center gap-2">
              {techIndex > 0 && (
                <span aria-hidden="true" className="text-border-hairline">
                  /
                </span>
              )}
              <span className="transition-colors duration-150 ease-out group-hover:text-text-dark-primary">
                {tech}
              </span>
            </span>
          ))}
        </div>

        {/* 4. Year + Award/Tag + Hover Arrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-3 md:flex-col md:items-end md:justify-start md:gap-1.5 md:pt-0.5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tracking-wider text-text-dark-muted">
              {project.year}
            </span>
            <ArrowRight
              aria-hidden="true"
              className="hidden h-4 w-4 text-text-dark-muted transition-transform duration-150 ease-out group-hover:translate-x-1 group-hover:text-accent-primary md:block"
            />
          </div>
          <span
            className={
              isFlagshipOrAward
                ? 'font-mono text-[11px] font-medium tracking-wide text-accent-primary md:text-right'
                : 'font-mono text-[11px] tracking-wide text-text-dark-muted md:text-right'
            }
          >
            {project.awardOrTag}
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function WorkSection({ onSelectProject }: { onSelectProject: (project: Project) => void }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [showArchive, setShowArchive] = useState(false);

  const featuredProjects = useMemo(
    () =>
      portfolio.projects.filter(
        (project) => project.featured && matchesCategory(project, activeCategory),
      ),
    [activeCategory],
  );

  const archiveProjects = useMemo(
    () =>
      portfolio.projects.filter(
        (project) => !project.featured && matchesCategory(project, activeCategory),
      ),
    [activeCategory],
  );

  return (
    <section
      id="projects"
      aria-labelledby="projects-section-heading"
      className="bg-transparent px-6 py-24 text-text-dark-primary sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 border-b border-border-hairline pb-8 md:flex-row md:items-end md:justify-between"
        >
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-accent-primary uppercase">
              01 / PROJECTS
            </p>
            <h2
              id="projects-section-heading"
              className="font-display text-3xl font-semibold tracking-tight text-text-dark-primary sm:text-5xl"
            >
              Selected Projects
            </h2>
          </div>

          {/* 4 Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <motion.button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveCategory(category)}
                  className="relative inline-flex min-h-11 items-center justify-center border border-border-hairline bg-bg-dark/60 px-4 py-2 font-mono text-xs tracking-wide backdrop-blur-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                >
                  {isActive && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: 0.18, ease: 'easeInOut' }}
                      className="absolute inset-0 bg-accent-primary"
                    />
                  )}
                  <span
                    className={`relative z-10 transition-colors duration-150 ${
                      isActive
                        ? 'font-medium text-bg-dark'
                        : 'text-text-dark-muted hover:text-text-dark-primary'
                    }`}
                  >
                    {category}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Featured Projects Tier */}
        <motion.div layout className="mt-10 space-y-6">
          <AnimatePresence mode="popLayout">
            {featuredProjects.length > 0 ? (
              featuredProjects.map((project, idx) => (
                <ProjectRow
                  key={project.id}
                  project={project}
                  index={idx}
                  onSelect={onSelectProject}
                />
              ))
            ) : (
              <motion.div
                key="empty-featured"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="border border-border-hairline bg-bg-dark/65 p-8 text-center backdrop-blur-sm"
              >
                <p className="font-mono text-xs tracking-wider text-text-dark-muted uppercase">
                  No featured builds in {activeCategory}.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Expandable Archive Tier */}
        {archiveProjects.length > 0 && (
          <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <div className="flex items-center justify-between border-t border-border-hairline pt-6">
              <span className="font-mono text-xs tracking-[0.16em] text-text-dark-muted uppercase">
                Archive // {archiveProjects.length} Earlier{' '}
                {archiveProjects.length === 1 ? 'Build' : 'Builds'}
              </span>
              <motion.button
                type="button"
                aria-expanded={showArchive}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowArchive((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-2 border border-border-hairline bg-bg-dark/65 px-4 py-2 font-mono text-xs tracking-wide text-text-dark-primary backdrop-blur-sm transition-colors duration-150 ease-out hover:border-accent-primary/60 hover:bg-bg-elevated/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>{showArchive ? 'Hide Earlier Projects' : 'Show Earlier Projects'}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 text-accent-primary transition-transform duration-150 ease-out ${
                    showArchive ? 'rotate-180' : ''
                  }`}
                />
              </motion.button>
            </div>

            <AnimatePresence initial={false}>
              {showArchive && (
                <motion.div
                  key="archive-list"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="mt-6 space-y-6"
                >
                  <AnimatePresence mode="popLayout">
                    {archiveProjects.map((project, idx) => (
                      <ProjectRow
                        key={project.id}
                        project={project}
                        index={idx}
                        onSelect={onSelectProject}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
