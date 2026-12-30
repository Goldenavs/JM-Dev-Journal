import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CornerDownLeft, Download, RotateCcw, Sparkles, X } from 'lucide-react';
import { portfolio } from '@/data/portfolio';

export interface AskJMModalProps {
  isOpen: boolean;
  initialPrompt?: string;
  onClose: () => void;
  onSelectProjectById: (projectId: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

type CitationAction =
  { type: 'project'; projectId: string; label: string } | { type: 'resume'; label: string };

const MAX_PROMPT_LENGTH = 300;
const TOKEN_PATTERN = /\[\[(project:[a-z0-9-]+|action:resume)\]\]/g;

function generateGroundedReply(rawQuery: string): string {
  const query = rawQuery.trim().toLowerCase();

  // Direct match against any project title or id in portfolio.json
  const matchedProject = portfolio.projects.find(
    (project) =>
      query.includes(project.id.toLowerCase()) ||
      query.includes(project.title.toLowerCase()) ||
      (project.id === 'esteroute-ai' &&
        (query.includes('esteroute') || query.includes('estero') || query.includes('floodway'))) ||
      (project.id === 'salbar' &&
        (query.includes('lora') ||
          query.includes('capstone') ||
          query.includes('off-grid') ||
          query.includes('pcb'))) ||
      (project.id === 'tingog' &&
        (query.includes('esp-now') ||
          query.includes('purok') ||
          query.includes('hackit') ||
          query.includes('ibpap'))) ||
      (project.id === 'alliance-ojt-library' &&
        (query.includes('alliance') ||
          query.includes('library') ||
          query.includes('razor') ||
          query.includes('.net'))),
  );

  if (matchedProject) {
    const stackPreview = matchedProject.stack.slice(0, 5).join(', ');
    const allianceExp =
      matchedProject.id === 'alliance-ojt-library'
        ? portfolio.timeline.find((t) => t.id === 'alliance-ojt')
        : undefined;

    if (allianceExp) {
      return `At ${allianceExp.organization} (${allianceExp.period}), ${portfolio.profile.handle} served as ${matchedProject.role} for a 4-intern engineering team. ${matchedProject.architecture} Core stack: ${stackPreview}. [[project:${matchedProject.id}]] [[action:resume]]`;
    }

    return `${matchedProject.title} (${matchedProject.awardOrTag}, ${matchedProject.year}) — ${matchedProject.role}. ${matchedProject.architecture} Stack: ${stackPreview}. [[project:${matchedProject.id}]]`;
  }

  // Strengths / Summary / About
  if (
    query.includes('strength') ||
    query.includes('top 3') ||
    query.includes('summarize') ||
    query.includes('summary') ||
    query.includes('who is') ||
    query.includes('about')
  ) {
    const domains = portfolio.skills
      .map((group) => `${group.title} (${group.items.slice(0, 3).join(', ')})`)
      .join('; ');
    return `${portfolio.profile.quickPitch} His top 3 technical pillars are ${domains}. [[project:salbar]] [[project:tingog]] [[project:alliance-ojt-library]]`;
  }

  // Internships / OJT / Work Experience
  if (
    query.includes('ojt') ||
    query.includes('intern') ||
    query.includes('flyrank') ||
    query.includes('experience') ||
    query.includes('work history')
  ) {
    const experiences = portfolio.timeline.filter((item) => item.type === 'experience');
    const summary = experiences
      .map((exp) => `${exp.role} at ${exp.organization} (${exp.period}) — ${exp.outcome}`)
      .join('. ');
    return `${portfolio.profile.handle} brings hands-on industry experience across ${experiences.length} roles: ${summary}. [[project:alliance-ojt-library]] [[action:resume]]`;
  }

  // Skills / Tech Stack
  if (
    query.includes('skill') ||
    query.includes('stack') ||
    query.includes('tech') ||
    query.includes('language') ||
    query.includes('framework') ||
    query.includes('embedded') ||
    query.includes('hardware') ||
    query.includes('ai')
  ) {
    const breakdown = portfolio.skills
      .map((group) => `${group.title}: ${group.items.join(', ')}`)
      .join(' | ');
    return `Here is ${portfolio.profile.handle}'s core technical stack from his dossier — ${breakdown}. [[project:salbar]] [[project:esteroute-ai]]`;
  }

  // Awards / Hackathons / Competitions / Certifications
  if (
    query.includes('award') ||
    query.includes('hackathon') ||
    query.includes('competition') ||
    query.includes('achievement') ||
    query.includes('cert') ||
    query.includes('datacamp') ||
    query.includes('cebi') ||
    query.includes('geas')
  ) {
    const list = portfolio.achievements
      .map((a) => `${a.title} (${a.result}, ${a.year})`)
      .join('; ');
    return `Notable hackathons, competitions, and certifications: ${list}. [[project:tingog]] [[action:resume]]`;
  }

  // Projects overview
  if (query.includes('project') || query.includes('build') || query.includes('portfolio')) {
    const featured = portfolio.projects.filter((p) => p.featured);
    const overview = featured.map((p) => `${p.title} (${p.awardOrTag})`).join(', ');
    const citations = featured.map((p) => `[[project:${p.id}]]`).join(' ');
    return `Featured builds include ${overview}—plus ${portfolio.projects.length - featured.length} additional archive systems. Select any dossier below to inspect architecture and trade-offs. ${citations}`;
  }

  // Resume / Education
  if (
    query.includes('resume') ||
    query.includes('cv') ||
    query.includes('pdf') ||
    query.includes('graduat') ||
    query.includes('school') ||
    query.includes('cit-u') ||
    query.includes('education')
  ) {
    return `${portfolio.profile.name} is pursuing ${portfolio.profile.education}, based in ${portfolio.profile.location}. You can grab his latest Resume PDF directly below. [[action:resume]]`;
  }

  // Contact / Hiring
  if (
    query.includes('contact') ||
    query.includes('email') ||
    query.includes('hire') ||
    query.includes('reach') ||
    query.includes('github') ||
    query.includes('linkedin')
  ) {
    return `You can reach ${portfolio.profile.handle} directly at ${portfolio.profile.email}, view his code on GitHub (@${portfolio.profile.github}), or download his resume below. [[action:resume]]`;
  }

  // Polite out-of-scope deflection
  return `I'm grounded strictly in ${portfolio.profile.handle}'s engineering dossier (projects, internships, skills, and achievements), so I don't have verified details on that topic. Try asking about SALBAR, Tingog, EsteRoute.AI, Alliance Software OJT, or his tech stack—or email him directly at ${portfolio.profile.email}. [[action:resume]]`;
}

function parseMessageContent(content: string): {
  cleanText: string;
  actions: CitationAction[];
} {
  const actions: CitationAction[] = [];
  const seen = new Set<string>();

  const cleanText = content
    .replace(TOKEN_PATTERN, (_match, token: string) => {
      if (seen.has(token)) {
        return '';
      }
      seen.add(token);

      if (token === 'action:resume') {
        actions.push({ type: 'resume', label: 'Download Resume PDF' });
      } else if (token.startsWith('project:')) {
        const projectId = token.slice('project:'.length);
        const project = portfolio.projects.find((p) => p.id === projectId);
        if (project) {
          actions.push({
            type: 'project',
            projectId: project.id,
            label: `Inspect ${project.title}`,
          });
        }
      }
      return '';
    })
    .replace(/\s{2,}/g, ' ')
    .trim();

  return { cleanText, actions };
}

export function AskJMModal({
  isOpen,
  initialPrompt,
  onClose,
  onSelectProjectById,
}: AskJMModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);
  const lastInitialPromptRef = useRef<string | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
  }, []);

  const submitPrompt = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim().slice(0, MAX_PROMPT_LENGTH);
      if (!trimmed) return;

      clearPendingTimer();

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'user',
        content: trimmed,
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsThinking(true);

      replyTimerRef.current = window.setTimeout(() => {
        const replyText = generateGroundedReply(trimmed);
        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: 'assistant',
          content: replyText,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsThinking(false);
        replyTimerRef.current = null;
      }, 240);
    },
    [clearPendingTimer],
  );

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

  // Focus input & auto-submit initialPrompt when opened
  useEffect(() => {
    if (!isOpen) {
      clearPendingTimer();
      setIsThinking(false);
      lastInitialPromptRef.current = null;
      return;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const trimmedInitial = initialPrompt?.trim();
    if (trimmedInitial && lastInitialPromptRef.current !== trimmedInitial) {
      lastInitialPromptRef.current = trimmedInitial;
      submitPrompt(trimmedInitial);
    }

    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, initialPrompt, submitPrompt, clearPendingTimer]);

  // Cleanup reply timer on unmount
  useEffect(() => {
    return () => {
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  // Scroll to newest message
  useEffect(() => {
    if (!scrollContainerRef.current) return;
    scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
  }, [messages, isThinking]);

  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.trim() || isThinking) return;
    submitPrompt(input);
  };

  const handleReset = () => {
    clearPendingTimer();
    setIsThinking(false);
    setMessages([]);
    setInput('');
    inputRef.current?.focus();
  };

  const handleProjectDeepLink = (projectId: string) => {
    onClose();
    onSelectProjectById(projectId);
  };

  const remainingWarning = useMemo(() => input.length >= MAX_PROMPT_LENGTH - 30, [input.length]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ask-jm-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          aria-hidden="false"
        >
          <motion.div
            key="ask-jm-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-jm-title"
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.17, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[84vh] w-full max-w-2xl flex-col overflow-hidden border border-border-hairline bg-bg-dark shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-border-hairline bg-bg-elevated/70 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-flex h-2 w-2 rounded-full bg-accent-primary"
                  aria-hidden="true"
                />
                <h2
                  id="ask-jm-title"
                  className="font-mono text-xs font-medium tracking-[0.14em] text-text-dark-primary uppercase"
                >
                  ASK JM // AI DOSSIER
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-11 items-center gap-1.5 border border-border-hairline px-3 font-mono text-xs text-text-dark-muted transition-colors hover:border-text-dark-muted hover:text-text-dark-primary"
                    aria-label="Reset conversation"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Reset</span>
                  </button>
                )}

                <kbd className="hidden border border-border-hairline bg-bg-dark px-2 py-1 font-mono text-[11px] text-text-dark-muted sm:inline-block">
                  ESC
                </kbd>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Ask JM modal"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-hairline text-text-dark-muted transition-colors hover:border-accent-primary hover:text-text-dark-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Conversation / Empty State */}
            <div
              ref={scrollContainerRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
            >
              <AnimatePresence mode="wait" initial={false}>
                {messages.length === 0 ? (
                  <motion.div
                    key="ask-jm-empty"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
                    className="space-y-5 py-2"
                  >
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-accent-primary">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GROUNDED PORTFOLIO BRIEFING</span>
                      </div>
                      <p className="text-sm leading-relaxed text-text-dark-muted">
                        Ask about {portfolio.profile.handle}&apos;s flagship systems, hardware &amp;
                        AI architecture, OJT leadership, or core stack. Responses are grounded
                        directly in his verified dossier with one-click project deep-links.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <p className="font-mono text-[11px] tracking-[0.12em] text-text-dark-muted uppercase">
                        Starter Prompts
                      </p>
                      <div className="flex flex-col gap-2">
                        {portfolio.starterPrompts.map((prompt, idx) => (
                          <motion.button
                            key={prompt}
                            type="button"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.16,
                              delay: 0.04 * idx,
                              ease: [0.2, 0.8, 0.2, 1],
                            }}
                            whileHover={{ x: 2 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => submitPrompt(prompt)}
                            className="group flex min-h-11 w-full items-center justify-between gap-3 border border-border-hairline bg-bg-elevated/60 px-4 py-2.5 text-left text-sm text-text-dark-primary transition-colors hover:border-accent-primary hover:bg-bg-elevated"
                          >
                            <span>{prompt}</span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-text-dark-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-primary"
                              aria-hidden="true"
                            />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ask-jm-thread"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.14 }}
                    className="space-y-4"
                  >
                    <AnimatePresence initial={false}>
                      {messages.map((message) => {
                        if (message.role === 'user') {
                          return (
                            <motion.div
                              key={message.id}
                              initial={{ opacity: 0, y: 8, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -4, scale: 0.98 }}
                              transition={{ duration: 0.17, ease: [0.2, 0.8, 0.2, 1] }}
                              className="flex justify-end"
                            >
                              <div className="max-w-[85%] border border-accent-primary/40 bg-accent-primary/10 px-4 py-2.5 text-sm text-text-dark-primary">
                                {message.content}
                              </div>
                            </motion.div>
                          );
                        }

                        const { cleanText, actions } = parseMessageContent(message.content);
                        return (
                          <motion.div
                            key={message.id}
                            initial={{ opacity: 0, y: 8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -4, scale: 0.98 }}
                            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                            className="flex justify-start"
                          >
                            <div className="max-w-[92%] space-y-3 border border-border-hairline bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-text-dark-primary">
                              <div className="font-mono text-[11px] tracking-[0.12em] text-text-dark-muted uppercase">
                                JM Dossier
                              </div>
                              <p className="text-text-dark-primary/95">{cleanText}</p>
                              {actions.length > 0 && (
                                <div className="flex flex-wrap gap-2 pt-1">
                                  {actions.map((action) =>
                                    action.type === 'project' ? (
                                      <motion.button
                                        key={action.projectId}
                                        type="button"
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleProjectDeepLink(action.projectId)}
                                        className="inline-flex min-h-11 items-center gap-1.5 border border-accent-primary bg-accent-primary/15 px-3.5 py-2 font-mono text-xs font-medium text-accent-hover transition-colors hover:bg-accent-primary hover:text-bg-dark"
                                      >
                                        <span>{action.label}</span>
                                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                      </motion.button>
                                    ) : (
                                      <motion.a
                                        key="action-resume"
                                        whileHover={{ y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        href={portfolio.profile.resumeUrl}
                                        download
                                        className="inline-flex min-h-11 items-center gap-1.5 border border-accent-primary bg-accent-primary/15 px-3.5 py-2 font-mono text-xs font-medium text-accent-hover transition-colors hover:bg-accent-primary hover:text-bg-dark"
                                      >
                                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                                        <span>{action.label}</span>
                                      </motion.a>
                                    ),
                                  )}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}

                      {isThinking && (
                        <motion.div
                          key="ask-jm-thinking"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.14 }}
                          className="flex justify-start"
                          aria-live="polite"
                          aria-label="Generating response"
                        >
                          <div className="inline-flex items-center gap-1.5 border border-border-hairline bg-bg-elevated px-4 py-3">
                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-primary" />
                            <span
                              className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-primary"
                              style={{ animationDelay: '100ms' }}
                            />
                            <span
                              className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-primary"
                              style={{ animationDelay: '200ms' }}
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleFormSubmit}
              className="border-t border-border-hairline bg-bg-elevated/60 px-4 py-3 sm:px-5"
            >
              <div className="flex items-center gap-2">
                <label htmlFor="ask-jm-input" className="sr-only">
                  Ask a question about {portfolio.profile.handle}
                </label>
                <input
                  ref={inputRef}
                  id="ask-jm-input"
                  type="text"
                  value={input}
                  maxLength={MAX_PROMPT_LENGTH}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about SALBAR, Tingog, Alliance OJT, or skills..."
                  className="min-h-11 flex-1 border border-border-hairline bg-bg-dark px-3.5 text-sm text-text-dark-primary placeholder:text-text-dark-muted focus:border-accent-primary focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send prompt"
                  className="inline-flex min-h-11 items-center gap-2 bg-accent-primary px-4 font-mono text-xs font-semibold tracking-wider text-bg-dark uppercase transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span>Ask</span>
                  <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-text-dark-muted">
                <span>Grounded in portfolio.json · Client preview</span>
                <span className={remainingWarning ? 'text-accent-primary' : undefined}>
                  {input.length}/{MAX_PROMPT_LENGTH}
                </span>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
