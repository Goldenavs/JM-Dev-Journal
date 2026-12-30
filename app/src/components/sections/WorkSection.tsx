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
  onSelect: (project: Project) => void;
}

function ProjectRow({ project, onSelect }: ProjectRowProps) {
  const isFlagshipOrAward =
    project.featured || /place|award|capstone|ojt|finalist/i.test(project.awardOrTag);

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group block w-full min-h-11 border border-border-hairline bg-bg-dark p-6 text-left transition-colors duration-150 ease-out hover:border-text-dark-muted/40 hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary sm:p-7"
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

        {/* 3. 3–4 Core Tech Stack Pills */}
        <div className="flex flex-wrap gap-2 md:col-span-3 md:pt-1">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="border border-border-hairline bg-bg-elevated/60 px-2.5 py-1 font-mono text-[11px] tracking-tight text-text-dark-muted transition-colors duration-150 ease-out group-hover:border-text-dark-muted/30 group-hover:text-text-dark-primary"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* 4. Year + Award/Tag Badge + Hover Arrow */}
        <div className="flex flex-wrap items-center justify-between gap-2 md:col-span-3 md:flex-col md:items-end md:justify-start md:gap-2.5 md:pt-0.5">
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
                ? 'inline-flex items-center border border-accent-primary/40 bg-accent-primary/10 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide text-accent-primary'
                : 'inline-flex items-center border border-border-hairline px-2.5 py-1 font-mono text-[11px] tracking-wide text-text-dark-muted'
            }
          >
            {project.awardOrTag}
          </span>
        </div>
      </div>
    </button>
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
      id="work"
      aria-labelledby="work-section-heading"
      className="bg-bg-dark px-6 py-24 text-text-dark-primary sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-b border-border-hairline pb-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.2em] text-accent-primary uppercase">
              01 / SELECTED WORK
            </p>
            <h2
              id="work-section-heading"
              className="font-display text-3xl font-semibold tracking-tight text-text-dark-primary sm:text-5xl"
            >
              Selected Work
            </h2>
          </div>

          {/* 4 Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className="relative inline-flex min-h-11 items-center justify-center border border-border-hairline px-4 py-2 font-mono text-xs tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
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
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Projects Tier */}
        <div className="mt-10 space-y-6">
          {featuredProjects.length > 0 ? (
            featuredProjects.map((project) => (
              <ProjectRow key={project.id} project={project} onSelect={onSelectProject} />
            ))
          ) : (
            <div className="border border-border-hairline bg-bg-elevated/40 p-8 text-center">
              <p className="font-mono text-xs tracking-wider text-text-dark-muted uppercase">
                No featured builds in {activeCategory}.
              </p>
            </div>
          )}
        </div>

        {/* Expandable Archive Tier */}
        {archiveProjects.length > 0 && (
          <div className="mt-10">
            <div className="flex items-center justify-between border-t border-border-hairline pt-6">
              <span className="font-mono text-xs tracking-[0.16em] text-text-dark-muted uppercase">
                Archive // {archiveProjects.length} Earlier{' '}
                {archiveProjects.length === 1 ? 'Build' : 'Builds'}
              </span>
              <button
                type="button"
                aria-expanded={showArchive}
                onClick={() => setShowArchive((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-2 border border-border-hairline bg-bg-dark px-4 py-2 font-mono text-xs tracking-wide text-text-dark-primary transition-colors duration-150 ease-out hover:border-accent-primary/60 hover:bg-bg-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>{showArchive ? 'Hide Earlier Projects' : 'Show Earlier Projects'}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 text-accent-primary transition-transform duration-150 ease-out ${
                    showArchive ? 'rotate-180' : ''
                  }`}
                />
              </button>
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
                  {archiveProjects.map((project) => (
                    <ProjectRow key={project.id} project={project} onSelect={onSelectProject} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
