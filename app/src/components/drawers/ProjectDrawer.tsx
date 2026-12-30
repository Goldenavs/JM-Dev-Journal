import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, X } from 'lucide-react';
import type { Project } from '@/data/types';

interface ProjectDrawerContentProps {
  project: Project;
  onClose: () => void;
}

function ProjectDrawerContent({ project, onClose }: ProjectDrawerContentProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = project.images;
  const totalImages = images.length;
  const currentImage = images[activeIndex] ?? null;

  const isFlagshipOrAward =
    project.featured || /place|award|capstone|ojt|finalist/i.test(project.awardOrTag);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (totalImages > 1) {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          setActiveIndex((prev) => (prev + 1) % totalImages);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, totalImages]);

  const handlePrev = () => {
    if (totalImages <= 1) return;
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  const handleNext = () => {
    if (totalImages <= 1) return;
    setActiveIndex((prev) => (prev + 1) % totalImages);
  };

  return (
    <motion.aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-2xl flex-col border-l border-border-hairline bg-bg-dark text-text-dark-primary shadow-2xl"
    >
      {/* Top Sticky Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-border-hairline bg-bg-dark px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-medium tracking-[0.18em] text-text-dark-muted">
            CASE STUDY // {project.index}
          </span>
          <span
            className={
              isFlagshipOrAward
                ? 'inline-flex items-center border border-accent-primary/40 bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wide text-accent-primary'
                : 'inline-flex items-center border border-border-hairline px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-text-dark-muted'
            }
          >
            {project.awardOrTag}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project case study"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-hairline bg-bg-dark text-text-dark-muted transition-colors duration-150 ease-out hover:border-text-dark-muted/50 hover:bg-bg-elevated hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      {/* Scrollable Case Study Content */}
      <div className="flex-1 space-y-8 overflow-y-auto px-6 py-8 sm:px-8">
        {/* Title & Summary */}
        <header className="space-y-3">
          <h2
            id="project-drawer-title"
            className="font-display text-3xl font-semibold tracking-tight text-text-dark-primary sm:text-4xl"
          >
            {project.title}
          </h2>
          <p className="text-base leading-relaxed text-text-dark-muted">{project.oneLiner}</p>
        </header>

        {/* Role & Timeline Metadata */}
        <div className="grid grid-cols-1 gap-4 border-y border-border-hairline py-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="font-mono text-[11px] tracking-[0.16em] text-text-dark-muted uppercase">
              Role
            </p>
            <p className="text-sm font-medium text-text-dark-primary">{project.role}</p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[11px] tracking-[0.16em] text-text-dark-muted uppercase">
              Timeline
            </p>
            <p className="font-mono text-sm text-text-dark-primary">{project.timeline}</p>
          </div>
        </div>

        {/* Action Links */}
        {(project.links.live || project.links.github) && (
          <div className="flex flex-wrap gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 bg-accent-primary px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-bg-dark transition-colors duration-150 ease-out hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <span>Live Deployment</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-border-hairline bg-bg-elevated px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-text-dark-primary transition-colors duration-150 ease-out hover:border-accent-primary/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <Code2 aria-hidden="true" className="h-4 w-4 text-accent-primary" />
                <span>View on GitHub</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </div>
        )}

        {/* Editorial Placeholder Media Carousel */}
        {currentImage && (
          <section aria-label="Project media gallery" className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] tracking-[0.16em] text-text-dark-muted uppercase">
                Visual Plates // {String(activeIndex + 1).padStart(2, '0')} of{' '}
                {String(totalImages).padStart(2, '0')}
              </p>
              {totalImages > 1 && (
                <span className="hidden font-mono text-[11px] text-text-dark-muted sm:inline">
                  ← / → keys to navigate
                </span>
              )}
            </div>

            <div className="border border-border-hairline bg-bg-elevated">
              {/* 16:9 Editorial Placeholder Frame */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-border-hairline bg-bg-dark p-5 sm:p-6">
                {/* Subtle technical grid background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />

                {/* Editorial frame corner markers & plate metadata */}
                <div className="relative z-10 flex h-full flex-col justify-between border border-dashed border-border-hairline/90 p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="border border-accent-primary/40 bg-accent-primary/10 px-2 py-0.5 font-mono text-[11px] tracking-wider text-accent-primary">
                      FIG {project.index}.{String(activeIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-text-dark-muted uppercase">
                      16:9 · WebP Slot
                    </span>
                  </div>

                  <div className="my-auto py-3 text-center">
                    <p className="font-mono text-xs tracking-[0.14em] text-text-dark-primary uppercase">
                      {currentImage.label}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-text-dark-muted">
                      id: {currentImage.id}
                    </p>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-text-dark-muted uppercase">
                    <span>{project.title}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </div>

              {/* Caption + Carousel Controls */}
              <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-text-dark-muted">
                  {currentImage.caption}
                </p>

                {totalImages > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous project visual"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-hairline bg-bg-dark text-text-dark-primary transition-colors duration-150 ease-out hover:border-accent-primary/60 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                    >
                      <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next project visual"
                      className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-hairline bg-bg-dark text-text-dark-primary transition-colors duration-150 ease-out hover:border-accent-primary/60 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                    >
                      <ChevronRight aria-hidden="true" className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* Problem Statement */}
        <section className="space-y-2.5">
          <h3 className="font-mono text-xs tracking-[0.18em] text-accent-primary uppercase">
            01 / Problem Statement
          </h3>
          <p className="text-sm leading-relaxed text-text-dark-primary/90 sm:text-base">
            {project.problem}
          </p>
        </section>

        {/* System Architecture */}
        <section className="space-y-2.5 border-t border-border-hairline pt-6">
          <h3 className="font-mono text-xs tracking-[0.18em] text-accent-primary uppercase">
            02 / System Architecture
          </h3>
          <p className="text-sm leading-relaxed text-text-dark-primary/90 sm:text-base">
            {project.architecture}
          </p>
        </section>

        {/* Key Engineering Trade-offs */}
        <section className="space-y-3 border-t border-border-hairline pt-6">
          <h3 className="font-mono text-xs tracking-[0.18em] text-accent-primary uppercase">
            03 / Key Engineering Trade-offs
          </h3>
          <ul className="space-y-3">
            {project.tradeoffs.map((tradeoff, idx) => (
              <li
                key={tradeoff}
                className="flex gap-3 border border-border-hairline bg-bg-elevated/50 p-4 text-sm leading-relaxed text-text-dark-primary/90"
              >
                <span className="shrink-0 font-mono text-xs font-medium text-accent-primary">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{tradeoff}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Tech Stack */}
        <section className="space-y-3 border-t border-border-hairline pt-6 pb-4">
          <h3 className="font-mono text-xs tracking-[0.18em] text-accent-primary uppercase">
            04 / Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-border-hairline bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-dark-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </motion.aside>
  );
}

export function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <div key="project-drawer-root" className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            key="project-drawer-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <ProjectDrawerContent key={project.id} project={project} onClose={onClose} />
        </div>
      )}
    </AnimatePresence>
  );
}
