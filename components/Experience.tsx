import { Reveal } from '@/components/Reveal';
import { portfolioData } from '@/data/portfolio';

// experience
export function Experience() {
  const { experiences } = portfolioData;

  return (
    <section
      id="experience"
      className="border-b border-zinc-200 py-20 lg:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              03. Professional Experience
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
              Engineering roles & production delivery.
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Hands-on experience delivering responsive web interfaces, backend APIs, and
              production server deployments.
            </p>
          </div>
        </Reveal>

        {/* Vertical Timeline */}
        <div className="relative mt-12 space-y-8 pl-7 sm:pl-10">
          {/* Continuous hairline timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-1.5 w-px bg-zinc-200 sm:left-2.5 dark:bg-zinc-800"
          />

          {experiences.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 0.06}>
              <article className="relative">
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute top-7 -left-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-blue-600 bg-white sm:-left-9 dark:border-blue-400 dark:bg-zinc-950"
                />

                <div className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700">
                  <div className="flex flex-col justify-between gap-3 border-b border-zinc-100 pb-5 sm:flex-row sm:items-start dark:border-zinc-800">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                        <span className="font-mono tabular-nums text-blue-600 dark:text-blue-400">
                          {exp.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.type}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.location}</span>
                      </div>
                      <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {exp.position}
                      </h3>
                      <p className="mt-0.5 text-base font-medium text-zinc-700 dark:text-zinc-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-500"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-zinc-100 pt-4 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                      Core Stack:{' '}
                    </span>
                    {exp.stack.join(' · ')}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
