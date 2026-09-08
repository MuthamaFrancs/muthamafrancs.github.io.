"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data/site";
import { ExternalLink } from "@/components/ui/external-link";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";
import { useHasMounted } from "@/lib/hooks/use-has-mounted";

export function ProjectsAchievementsSection() {
  const [index, setIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
  const reduceMotion = useReducedMotionSafe();
  const mounted = useHasMounted();
  const total = projects.length;
  const active = projects[index];

  const go = (dir: -1 | 1) => {
    setIndex((i) => (i + dir + total) % total);
  };

  const slideMotion = mounted && !reduceMotion;

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-stone-200/60 py-20 dark:border-stone-800 md:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
              FEATURED WORK
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-serif text-3xl font-normal text-ink dark:text-white md:text-5xl"
            >
              Things I&apos;ve built
            </h2>
            <p className="mt-3 text-base text-ink-muted dark:text-stone-300 md:text-lg">
              Ideas are great. Making them useful is better.
            </p>
            <p className="mt-3 text-base text-ink-muted dark:text-stone-300 md:text-lg">
              A selection of systems, experiments and products I&apos;ve built around real problems — from event safety and payments to data, automation and community technology.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition duration-300 ${
                viewMode === "carousel"
                  ? "bg-accent text-white shadow-sm"
                  : "border border-stone-300 bg-surface-card text-ink-muted hover:border-accent/40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
              }`}
            >
              Featured Spotlight
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition duration-300 ${
                viewMode === "grid"
                  ? "bg-accent text-white shadow-sm"
                  : "border border-stone-300 bg-surface-card text-ink-muted hover:border-accent/40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
              }`}
            >
              View All ({total})
            </button>
          </div>
        </header>

        {viewMode === "carousel" ? (
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
            {/* Project Image Panel with 4px lift and warm border on hover */}
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="glass-card relative overflow-hidden rounded-3xl min-h-[300px] md:min-h-[380px] transition-colors duration-500 hover:border-accent/40 hover:shadow-warm-md"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={slideMotion ? { opacity: 0, x: 20 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  exit={slideMotion ? { opacity: 0, x: -20 } : { opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="relative h-full w-full min-h-[300px] md:min-h-[380px] bg-stone-100 dark:bg-stone-800"
                >
                  <Image
                    src={active.image}
                    alt={`Preview for ${active.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    priority={index === 0}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  {active.badge && (
                    <span className="absolute bottom-5 left-5 rounded-full bg-stone-900/90 px-4 py-1.5 text-[11px] font-medium text-stone-100 backdrop-blur-md shadow-sm">
                      {active.badge}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Project Copy & Controls Panel */}
            <div className="flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug + "-copy"}
                  initial={slideMotion ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={slideMotion ? { opacity: 0, y: -12 } : { opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="glass-card rounded-3xl p-6 md:p-8 flex-1 transition-all duration-500 hover:border-accent/40 hover:-translate-y-1 hover:shadow-warm-md"
                >
                  <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
                    {active.tagline}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-ink dark:text-white md:text-3xl">
                    {active.title}
                  </h3>

                  {/* Problem -> Built -> Outcome Structured Breakdown */}
                  <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted dark:text-stone-300">
                    <p>
                      <strong className="font-semibold text-ink dark:text-white">Problem:</strong>{" "}
                      {active.problem}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink dark:text-white">What I built:</strong>{" "}
                      {active.built}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink dark:text-white">Outcome:</strong>{" "}
                      <span className="text-accent dark:text-amber-400 font-medium">{active.outcome}</span>
                    </p>
                  </div>

                  {/* Tech Tags */}
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                    {active.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-stone-300/70 bg-stone-100/80 px-3 py-1 text-xs font-medium text-ink dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {active.links.map((link) => (
                      <ExternalLink
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-medium text-white transition duration-300 hover:bg-accent-hover shadow-sm"
                      >
                        {link.label}
                        <span aria-hidden>↗</span>
                      </ExternalLink>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Carousel Indicators & Arrow Nav */}
              <div className="flex items-center justify-between gap-4 px-2">
                <div className="flex gap-2" role="tablist" aria-label="Project slides">
                  {projects.map((p, i) => (
                    <button
                      key={p.slug}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Go to slide ${i + 1}: ${p.title}`}
                      className={`h-2 rounded-full transition-all duration-500 ease-out ${
                        i === index
                          ? "w-8 bg-accent"
                          : "w-2 bg-stone-300 dark:bg-stone-700 hover:bg-stone-400"
                      }`}
                      onClick={() => setIndex(i)}
                    />
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300/80 bg-surface-card text-ink transition duration-300 hover:border-accent/50 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
                    aria-label="Previous project"
                    onClick={() => go(-1)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300/80 bg-surface-card text-ink transition duration-300 hover:border-accent/50 dark:border-stone-700 dark:bg-stone-800 dark:text-white"
                    aria-label="Next project"
                    onClick={() => go(1)}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Grid View for All 5 Projects with 4px lift and warm border on hover */
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((proj) => (
              <motion.div
                key={proj.slug}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="glass-card flex flex-col overflow-hidden rounded-3xl transition-colors duration-500 hover:border-accent/40 hover:shadow-warm-md"
              >
                <div className="relative aspect-[16/10] w-full bg-stone-100 dark:bg-stone-800">
                  <Image
                    src={proj.image}
                    alt={`Preview for ${proj.title}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {proj.badge && (
                    <span className="absolute bottom-3 left-3 rounded-full bg-stone-900/90 px-3 py-1 text-[10px] font-medium text-white backdrop-blur">
                      {proj.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[10px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
                    {proj.tagline}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-normal text-ink dark:text-white">
                    {proj.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs text-ink-muted dark:text-stone-300 flex-1">
                    <p><strong>Problem:</strong> {proj.problem}</p>
                    <p><strong>Built:</strong> {proj.built}</p>
                    <p><strong>Outcome:</strong> <span className="text-accent font-medium">{proj.outcome}</span></p>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-stone-200 bg-stone-100/80 px-2.5 py-0.5 text-[10px] font-medium text-ink dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  {proj.links.length > 0 && (
                    <div className="mt-5 border-t border-stone-200/60 pt-4 dark:border-stone-800">
                      {proj.links.map((link) => (
                        <ExternalLink
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                        >
                          {link.label} ↗
                        </ExternalLink>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
