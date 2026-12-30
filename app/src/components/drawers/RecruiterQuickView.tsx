import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, X } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

export interface RecruiterQuickViewProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProjectById: (projectId: string) => void;
}

const bodyContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.03,
    },
  },
};

const bodyItemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.18,
      ease: [0.2, 0.8, 0.2, 1] as const,
    },
  },
};

export function RecruiterQuickView({
  isOpen,
  onClose,
  onSelectProjectById,
}: RecruiterQuickViewProps) {
  const { copied, copy } = useCopyToClipboard(2000);

  const flagshipProjects = portfolio.projects.filter((project) => project.featured).slice(0, 3);
  const experienceItems = portfolio.timeline.filter((item) => item.type === 'experience');
  const coreStackTags = portfolio.skills.flatMap((group) => group.items.slice(0, 4));

  // Body scroll lock & Escape dismiss while open
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOpenProject = (projectId: string) => {
    onClose();
    onSelectProjectById(projectId);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="quick-view-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          aria-hidden="false"
        >
          <motion.div
            key="quick-view-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="recruiter-quickview-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.17, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-border-hairline bg-bg-dark shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-border-hairline bg-bg-elevated/70 px-5 py-3">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-2 w-2 rounded-full bg-accent-primary"
                  aria-hidden="true"
                />
                <h2
                  id="recruiter-quickview-title"
                  className="font-mono text-xs font-semibold tracking-[0.14em] text-text-dark-primary uppercase"
                >
                  30-SECOND DOSSIER
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close 30-Second Dossier"
                className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-hairline text-text-dark-muted transition-colors hover:border-accent-primary hover:text-text-dark-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Single-Screen Executive Summary Body */}
            <motion.div
              variants={bodyContainerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4 overflow-y-auto px-5 py-4"
            >
              {/* Executive Pitch */}
              <motion.div variants={bodyItemVariants} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-lg font-bold tracking-tight text-text-dark-primary sm:text-xl">
                    {portfolio.profile.name}
                  </p>
                  <span className="font-mono text-xs text-text-dark-muted">
                    {portfolio.profile.location}
                  </span>
                </div>
                <p className="line-clamp-2 text-sm leading-relaxed text-text-dark-muted">
                  {portfolio.profile.quickPitch}
                </p>
              </motion.div>

              {/* Top 3 Flagship Projects */}
              <motion.div variants={bodyItemVariants} className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-text-dark-muted uppercase">
                    Flagship Systems (Click to Inspect)
                  </h3>
                  <span className="font-mono text-[11px] text-text-dark-muted">01 — 03</span>
                </div>
                <div className="divide-y divide-border-hairline border border-border-hairline bg-bg-elevated/40">
                  {flagshipProjects.map((project) => (
                    <motion.button
                      key={project.id}
                      type="button"
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.995 }}
                      onClick={() => handleOpenProject(project.id)}
                      className="group flex min-h-11 w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors hover:bg-bg-elevated"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-accent-primary">
                            {project.index}
                          </span>
                          <span className="font-display text-sm font-semibold text-text-dark-primary group-hover:text-accent-hover">
                            {project.title}
                          </span>
                          <span className="font-mono text-[11px] text-text-dark-muted">
                            · {project.awardOrTag}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-text-dark-muted">
                          {project.oneLiner}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-text-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary"
                        aria-hidden="true"
                      />
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Core Stack + OJT/Internship Summary */}
              <motion.div
                variants={bodyItemVariants}
                className="grid gap-4 border-t border-border-hairline pt-4 md:grid-cols-2"
              >
                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-text-dark-muted uppercase">
                    Core Stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {coreStackTags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border-hairline bg-bg-elevated px-2 py-0.5 font-mono text-[11px] text-text-dark-primary/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono text-[11px] tracking-[0.14em] text-text-dark-muted uppercase">
                    OJT &amp; Internship Track
                  </h3>
                  <div className="space-y-1.5">
                    {experienceItems.map((exp) => (
                      <div
                        key={exp.id}
                        className="border border-border-hairline bg-bg-elevated/50 px-3 py-2 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-medium text-text-dark-primary">
                            {exp.organization}
                          </span>
                          <span className="font-mono text-[11px] text-accent-primary">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-text-dark-muted">
                          {exp.role} · {exp.outcome}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Footer Action Bar */}
            <div className="flex flex-col gap-2.5 border-t border-border-hairline bg-bg-elevated/70 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => void copy(portfolio.profile.email)}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-border-hairline bg-bg-dark px-4 font-mono text-xs text-text-dark-primary transition-colors hover:border-accent-primary"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-accent-primary" aria-hidden="true" />
                    <span className="text-accent-hover">Copied! ({portfolio.profile.email})</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-text-dark-muted" aria-hidden="true" />
                    <span>Copy Email · {portfolio.profile.email}</span>
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                href={portfolio.profile.resumeUrl}
                download
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-accent-primary px-5 font-mono text-xs font-semibold tracking-wider text-bg-dark uppercase transition-colors hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
