import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Sparkles, X, Zap } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

export interface NavbarProps {
  activeSection: string;
  onOpenAskJM: (initialPrompt?: string) => void;
  onOpenQuickView: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Navbar({ activeSection, onOpenAskJM, onOpenQuickView }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleMobileAction = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
      className="sticky top-0 z-40 border-b border-border-hairline/80 bg-bg-dark/75 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Minimalist Monochrome Brand Mark */}
        <a
          href="#hero"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-11 items-center gap-2.5 text-text-dark-primary transition-colors duration-150 hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
        >
          <span aria-hidden="true" className="inline-block h-2 w-2 bg-accent-primary" />
          <span className="font-display text-sm font-bold tracking-[0.14em] uppercase sm:text-base">
            {portfolio.profile.handle}
          </span>
        </a>

        {/* Center: Desktop Section Anchor Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-11 items-center px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary ${
                  isActive
                    ? 'text-text-dark-primary'
                    : 'text-text-dark-muted hover:text-text-dark-primary'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                    className="absolute right-3.5 bottom-1.5 left-3.5 h-[2px] bg-accent-primary"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Desktop Utility & Primary AI Trigger */}
        <div className="hidden items-center gap-2 md:flex">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.14 }}
            onClick={onOpenQuickView}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-sm border border-border-hairline px-3 text-xs font-medium text-text-dark-muted transition-colors duration-150 hover:border-text-dark-muted/60 hover:bg-bg-elevated/80 hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Zap className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
            <span>Quick View</span>
          </motion.button>

          <a
            href={portfolio.profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 px-3 text-xs font-medium text-text-dark-muted transition-colors duration-150 hover:text-text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.14 }}
            onClick={() => onOpenAskJM()}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-accent-primary px-4 text-xs font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask JM</span>
            <kbd className="rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-tight text-white/95">
              ⌘K
            </kbd>
          </motion.button>
        </div>

        {/* Mobile Controls (< 768px) */}
        <div className="flex items-center gap-2 md:hidden">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => handleMobileAction(() => onOpenAskJM())}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full bg-accent-primary px-3.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ask JM</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-sm border border-border-hairline bg-bg-elevated/80 text-text-dark-primary transition-colors duration-150 hover:border-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t border-border-hairline bg-bg-dark/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-11 items-center justify-between border-b border-border-hairline/60 px-2 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-accent-primary'
                        : 'text-text-dark-primary hover:text-accent-hover'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-text-dark-muted">0{index + 1}</span>
                      <span>{link.label}</span>
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-accent-primary"
                      />
                    )}
                  </a>
                );
              })}

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleMobileAction(onOpenQuickView)}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-border-hairline bg-bg-elevated px-3 text-xs font-medium text-text-dark-primary transition-colors duration-150 hover:border-accent-primary"
                >
                  <Zap className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                  <span>Quick View</span>
                </button>

                <a
                  href={portfolio.profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-sm border border-border-hairline bg-bg-elevated px-3 text-xs font-medium text-text-dark-primary transition-colors duration-150 hover:border-accent-primary"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
