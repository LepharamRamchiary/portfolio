import { Award, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { portfolioData } from '@/data/portfolio';

// e&a
export function EducationAndAchievements() {
  const { education, achievements } = portfolioData;

  return (
    <section
      id="achievements"
      className="border-b border-zinc-200 py-20 lg:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                05. Education
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
                Academic foundation in computer science.
              </h2>

              <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/70">
                <div className="flex items-start justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800">
                  <div>
                    <p className="font-mono text-xs font-medium text-blue-600 tabular-nums dark:text-blue-400">
                      Graduated {education.graduationYear}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {education.degree}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {education.field}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                    <GraduationCap
                      className="h-5 w-5 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {education.institution}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {education.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {education.summary}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Achievements Column */}
          <div className="lg:col-span-7">
            <Reveal delay={0.06}>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                06. Achievements & Highlights
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
                Measurable outcomes & engineering depth.
              </h2>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {achievements.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-blue-600 tabular-nums dark:text-blue-400">
                        {item.metric}
                      </span>
                      <Award
                        className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-zinc-950 dark:text-zinc-100">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
