import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { portfolio } from '@/data/portfolio';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';

export function Footer() {
  const { profile } = portfolio;
  const { copied, copy } = useCopyToClipboard(2000);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = () => {
    void copy(profile.email);
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-bg-paper text-text-paper-primary"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        {/* Closing Editorial Poster CTA */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-6 lg:col-span-8">
            <p className="font-mono text-xs tracking-[0.18em] text-text-paper-muted uppercase">
              05 / CONTACT
            </p>

            <h2
              id="contact-heading"
              className="font-display text-6xl font-bold leading-[0.92] tracking-[-0.04em] text-text-paper-primary sm:text-7xl md:text-8xl"
            >
              LET&rsquo;S BUILD.
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-text-paper-muted sm:text-lg">
              Open to software engineering, applied AI, and embedded systems internships, capstone
              collaborations, and full-time roles ahead of {profile.graduationTarget}.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 bg-text-paper-primary px-5 py-2.5 font-mono text-xs font-medium tracking-wide text-bg-paper transition-transform duration-120 hover:bg-text-paper-primary/90 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-accent-primary" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Copied!' : `Copy ${profile.email}`}</span>
              </button>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-11 items-center gap-2 border border-text-paper-primary/25 px-4 py-2.5 font-mono text-xs font-medium text-text-paper-primary transition-colors duration-150 hover:border-text-paper-primary hover:bg-text-paper-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open Mail</span>
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="inline-flex min-h-11 items-center gap-2 border border-text-paper-primary/25 px-4 py-2.5 font-mono text-xs font-medium text-text-paper-primary transition-colors duration-150 hover:border-accent-primary hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Monochrome Social & Archive Directory */}
          <div className="lg:col-span-4">
            <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-text-paper-muted uppercase">
              Directory &amp; Archive
            </p>
            <ul className="divide-y divide-text-paper-primary/15 border-y border-text-paper-primary/15">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center justify-between gap-4 py-2 text-sm text-text-paper-primary transition-colors duration-150 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                  >
                    <span className="font-medium">{social.label}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-paper-muted transition-colors duration-150 group-hover:text-accent-primary">
                      {social.handle && <span>{social.handle}</span>}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}

              <li>
                <a
                  href={profile.v1ArchiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-center justify-between gap-4 py-2 text-sm text-text-paper-primary transition-colors duration-150 hover:text-accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                >
                  <span className="font-medium">Dev Journal v1.0</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-text-paper-muted transition-colors duration-150 group-hover:text-accent-primary">
                    <span>Archive</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Build Stamp Bar */}
        <div className="mt-16 flex flex-col gap-2 border-t border-text-paper-primary/15 pt-6 font-mono text-xs text-text-paper-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="tracking-wide uppercase">DEV JOURNAL 2.0 // {profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
