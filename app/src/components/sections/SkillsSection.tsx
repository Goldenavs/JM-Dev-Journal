import { portfolio } from '@/data/portfolio';

export function SkillsSection() {
  const { skills } = portfolio;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-y border-border-hairline bg-[#141414] py-20 text-text-dark-primary md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header */}
        <header className="mb-12 flex flex-col gap-3 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-primary">
              03 / SKILLS &amp; CAPABILITIES
            </p>
            <h2
              id="skills-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-text-dark-primary sm:text-4xl"
            >
              Technical Index.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-text-dark-muted">
            Core languages, frameworks, and embedded toolchains shipped across capstone hardware,
            internships, and production web apps.
          </p>
        </header>

        {/* 3-Column Editorial Index with Vertical Hairlines */}
        <div className="grid grid-cols-1 divide-y divide-border-hairline border-t border-border-hairline md:grid-cols-3 md:divide-x md:divide-y-0">
          {skills.map((group) => (
            <div
              key={group.index}
              className="py-8 first:pt-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0"
            >
              <div className="mb-6 flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium tracking-[0.14em] text-accent-primary">
                  {group.index} /
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight text-text-dark-primary">
                  {group.title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-sm border border-border-hairline bg-bg-elevated px-3 py-1.5 font-mono text-xs text-text-dark-primary"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
