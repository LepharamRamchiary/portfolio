import { Reveal } from '@/components/Reveal';
import { portfolioData } from '@/data/portfolio';

// about
export function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="border-b border-zinc-200 py-20 lg:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Section Title & Focus */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                01. About Me
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
                {about.heading}
              </h2>
            </div>

            {/* Narrative */}
            <div className="space-y-5 lg:col-span-7">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Three Clean Engineering Pillars */}
        <Reveal delay={0.08}>
          <div className="mt-14 grid gap-6 sm:grid-cols-3">
            {about.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
              >
                <div className="font-mono text-xs font-medium text-blue-600 tabular-nums dark:text-blue-400">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
