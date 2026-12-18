'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight, Check, Download, Facebook, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { downloadResumePdf } from '@/lib/resume-pdf';

function SocialIcon({ platform }: { platform: 'github' | 'linkedin' | 'facebook' }) {
  switch (platform) {
    case 'github':
      return <Github className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case 'facebook':
      return <Facebook className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Hero() {
  const [downloaded, setDownloaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { profile } = portfolioData;

  const handleDownloadResume = () => {
    downloadResumePdf();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Subtle architectural background grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(113,113,122,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(113,113,122,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_65%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="animate-hero-enter flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
                {profile.title}
                <span aria-hidden="true" className="mx-2 text-zinc-400 dark:text-zinc-600">
                  ·
                </span>
                <span className="text-zinc-600 dark:text-zinc-400">
                  {profile.location}
                </span>
              </p>

              <h1 className="mt-4 max-w-2xl text-[clamp(2.5rem,4.5vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-zinc-950 [text-wrap:balance] dark:text-zinc-50">
                {profile.name}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
                {profile.heroIntro}
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={handleScrollToProjects}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus-visible:ring-offset-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View My Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800 dark:focus-visible:ring-offset-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
              <span className="text-xs font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                Connect
              </span>
              <div className="flex items-center gap-4">
                {profile.socialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile`}
                    className="inline-flex min-h-10 items-center gap-2 rounded-md px-2.5 py-1.5 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    <SocialIcon platform={social.platform} />
                    <span>{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Portrait Column (stretches to match left column height) */}
          <div className="animate-hero-enter-delay lg:col-span-5">
            <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              {!imgError ? (
                <Image
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  fill
                  priority
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  onError={() => setImgError(true)}
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[360px] flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 p-8 text-center dark:from-zinc-900 dark:to-zinc-800">
                  <span className="font-display text-4xl font-bold tracking-tight text-zinc-700 dark:text-zinc-200">
                    LR
                  </span>
                  <span className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                    {profile.name}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip */}
        <div className="mt-12 grid grid-cols-2 divide-x divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white sm:divide-y-0 lg:mt-16 lg:grid-cols-4 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/60">
          {profile.heroHighlights.map((item) => (
            <div key={item.label} className="px-5 py-5 sm:px-6">
              <div className="font-display text-2xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                {item.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-zinc-600 dark:text-zinc-400">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
