import { Code2, Database, Server, Wrench } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { portfolioData, type SkillCategory } from '@/data/portfolio';

function CategoryIcon({ icon }: { icon: SkillCategory['icon'] }) {
  switch (icon) {
    case 'frontend':
      return <Code2 className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
    case 'backend':
      return <Server className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
    case 'database':
      return <Database className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
    case 'tools':
      return <Wrench className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />;
  }
}

// skills
export function Skills() {
  const { skillCategories } = portfolioData;

  return (
    <section
      id="skills"
      className="border-b border-zinc-200 bg-zinc-50/70 py-20 lg:py-24 dark:border-zinc-800/80 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              02. Technical Skills
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
              Core technologies across the full stack.
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Organized by architectural layer—from responsive component systems to server
              runtimes, databases, and Linux deployment tooling.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.05}>
              <div className="h-full rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/70">
                <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-5 dark:border-zinc-800">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                    <CategoryIcon icon={category.icon} />
                  </div>
                </div>

                <ul className="mt-4 grid grid-cols-2 gap-x-6">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-between border-b border-zinc-100 py-3 text-sm font-medium text-zinc-800 last:border-b-0 dark:border-zinc-800/70 dark:text-zinc-200"
                    >
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
