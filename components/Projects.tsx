"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ExternalLink, Eye, Github, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal } from "@/components/Reveal";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

type FilterType = "All" | "Full Stack" | "LLM" | "Backend" | "Frontend";

// Project
export function Projects() {
  const [filter, setFilter] = useState<FilterType>("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const { projects } = portfolioData;

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);
  const visibleProjects = showAllProjects
    ? filteredProjects
    : filteredProjects.slice(0, 4);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200 bg-zinc-50/70 py-20 lg:py-24 dark:border-zinc-800/80 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                04. Featured Projects
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl dark:text-zinc-50">
                Selected full-stack and frontend systems.
              </h2>
              <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
                Production portals, operational platforms, and interfaces
                engineered for speed, clarity, and maintainability.
              </p>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex w-fit items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900"
            >
              {(
                [
                  "All",
                  "Full Stack",
                  "LLM",
                  "Backend",
                  "Frontend",
                ] as FilterType[]
              ).map((tab) => {
                const isActive = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setFilter(tab);
                      setShowAllProjects(false);
                    }}
                    aria-pressed={isActive}
                    className={`min-h-9 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div
          id="project-cards"
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
            >
              {/* Project Preview Image */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect ${project.title} details`}
                className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-950 cursor-pointer"
              >
                {!failedImages[project.id] ? (
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    referrerPolicy="no-referrer"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [project.id]: true,
                      }))
                    }
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-6 text-center dark:from-zinc-900 dark:to-zinc-800">
                    <span className="font-display text-lg font-semibold text-zinc-800 dark:text-zinc-200">
                      {project.title}
                    </span>
                    <span className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {project.category} · {project.year}
                    </span>
                  </div>
                )}

                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-zinc-950/80 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Overview</span>
                </span>
              </button>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="text-blue-600 dark:text-blue-400">
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-left transition-colors hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:hover:text-blue-400 rounded-sm cursor-pointer"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Unboxed typographic technology list */}
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {project.technologies.join(" · ")}
                  </p>

                  {/* Action Buttons */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target={
                            project.liveUrl.startsWith("#")
                              ? undefined
                              : "_blank"
                          }
                          rel={
                            project.liveUrl.startsWith("#")
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
                        >
                          <span>Live Demo</span>
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        {filteredProjects.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllProjects((showAll) => !showAll)}
              aria-expanded={showAllProjects}
              aria-controls="project-cards"
              className="inline-flex cursor-pointer min-h-11 items-center justify-center rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
            >
              {showAllProjects ? "Show fewer projects" : "View more projects"}
            </button>
          </div>
        )}
      </div>

      {/* Project Case Study & Interactive Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/95">
                <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="text-blue-600 dark:text-blue-400">
                    {selectedProject.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {selectedProject.year}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                  {!failedImages[selectedProject.id] ? (
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.imageAlt}
                      fill
                      referrerPolicy="no-referrer"
                      sizes="(max-width: 768px) 100vw, 720px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-8 text-center">
                      <span className="font-display text-lg font-semibold text-zinc-700 dark:text-zinc-300">
                        {selectedProject.title}
                      </span>
                    </div>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-6 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  {selectedProject.description}
                </p>

                <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                  <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                    Key Engineering Highlights
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                      Technologies:{" "}
                    </span>
                    {selectedProject.technologies.join(" · ")}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target={
                        selectedProject.liveUrl.startsWith("#")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        selectedProject.liveUrl.startsWith("#")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-blue-500 dark:hover:text-white whitespace-nowrap shrink-0"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>View Source on GitHub</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-10 items-center rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
