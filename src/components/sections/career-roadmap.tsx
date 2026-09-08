"use client";

import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";
import {
  certifications,
  education,
  experience,
} from "@/lib/data/site";
import { ExternalLink } from "@/components/ui/external-link";
import { CountUp } from "@/components/ui/count-up";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

export function CareerRoadmapSection() {
  const reduceMotion = useReducedMotionSafe();

  return (
    <section
      id="career"
      className="scroll-mt-24 border-t border-stone-200/60 py-20 dark:border-stone-800 md:py-28"
      aria-labelledby="career-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-14 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
            BACKGROUND & EXPERIENCE
          </p>
          <h2
            id="career-heading"
            className="mt-2 font-serif text-3xl font-normal text-ink dark:text-white md:text-5xl"
          >
            Where I&apos;ve been learning by doing
          </h2>
          <p className="mt-3 text-base text-ink-muted dark:text-stone-300 md:text-lg">
            My journey has moved between technology, data, community and operations — learning not only how to build systems, but how to understand the people and environments those systems serve.
          </p>
        </header>

        {/* Animated Stat Counter Highlights */}
        <motion.div
          variants={reduceMotion ? undefined : fadeIn}
          initial={false}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-40px" }}
          className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6"
        >
          <div className="glass-card rounded-2xl p-5 text-center transition duration-500 hover:-translate-y-1 hover:border-accent/40">
            <p className="font-serif text-3xl font-normal text-accent md:text-4xl">
              <CountUp end={750} suffix="+" duration={0.7} />
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted dark:text-stone-300">
              Students Onboarded
            </p>
          </div>

          <div className="glass-card rounded-2xl p-5 text-center transition duration-500 hover:-translate-y-1 hover:border-accent/40">
            <p className="font-serif text-3xl font-normal text-accent md:text-4xl">
              <CountUp end={15} suffix="+" duration={0.7} />
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted dark:text-stone-300">
              Weekly Hours Saved
            </p>
          </div>

          <div className="glass-card col-span-2 rounded-2xl p-5 text-center transition duration-500 hover:-translate-y-1 hover:border-accent/40 sm:col-span-1">
            <p className="font-serif text-3xl font-normal text-accent md:text-4xl">
              <CountUp end={1} suffix="st" duration={0.7} />
            </p>
            <p className="mt-1 text-xs font-medium text-ink-muted dark:text-stone-300">
              Place Hackathon Wins
            </p>
          </div>
        </motion.div>

        <motion.div
          variants={reduceMotion ? undefined : staggerContainer}
          initial={false}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-10 lg:grid-cols-2"
        >
          {/* Column 1: Experience with Animated Timeline Connecting Line */}
          <motion.div
            variants={reduceMotion ? undefined : fadeIn}
            className="glass-card rounded-3xl p-6 md:p-10"
          >
            <h3 className="font-serif text-2xl font-normal text-ink dark:text-white">
              Experience
            </h3>

            <div className="relative mt-8">
              {/* Self-drawing vertical timeline connecting line */}
              <motion.div
                initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                style={{ originY: 0 }}
                className="absolute left-[7px] top-2 bottom-4 w-[2px] bg-accent/40 dark:bg-accent/50"
              />

              <ul className="space-y-10">
                {experience.map((job) => (
                  <li key={job.role + job.company} className="relative pl-7">
                    {/* Timeline Node Bullet */}
                    <span className="absolute left-[2px] top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-surface bg-accent shadow-sm dark:border-stone-900" />
                    
                    <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
                      {job.period}
                    </p>
                    <h4 className="mt-1 font-serif text-xl font-normal text-ink dark:text-white">
                      {job.role}
                    </h4>
                    <p className="text-xs font-medium text-ink-muted dark:text-stone-400">
                      @{" "}
                      <ExternalLink
                        href={job.companyHref}
                        className="text-accent underline decoration-accent/30 underline-offset-2 hover:decoration-accent"
                      >
                        {job.company}
                      </ExternalLink>
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-ink-muted dark:text-stone-300">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-stone-400 dark:bg-stone-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Column 2: Education & Certifications with Animated Timeline Line */}
          <motion.div
            variants={reduceMotion ? undefined : fadeIn}
            className="space-y-10"
          >
            {/* Education Card */}
            <div className="glass-card rounded-3xl p-6 md:p-10">
              <h3 className="font-serif text-2xl font-normal text-ink dark:text-white">
                Education
              </h3>

              <div className="relative mt-6">
                {/* Self-drawing vertical line for Education */}
                <motion.div
                  initial={reduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
                  style={{ originY: 0 }}
                  className="absolute left-[7px] top-2 bottom-3 w-[2px] bg-sage/40 dark:bg-sage/50"
                />

                <ol className="space-y-6">
                  {education.map((item) => (
                    <li key={item.institution} className="relative pl-7">
                      <span className="absolute left-[2px] top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-surface bg-sage shadow-sm dark:border-stone-900" />
                      <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
                        {item.period}
                      </p>
                      <h4 className="mt-0.5 font-serif text-lg font-normal text-ink dark:text-white">
                        <ExternalLink
                          href={item.href}
                          className="hover:underline"
                        >
                          {item.institution}
                        </ExternalLink>
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-ink-muted dark:text-stone-300">
                        {item.credential}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted/80 dark:text-stone-400">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Certifications Card */}
            <div className="glass-card rounded-3xl p-6 md:p-10">
              <h3 className="font-serif text-2xl font-normal text-ink dark:text-white">
                Certifications
              </h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {certifications.map((c) => (
                  <div
                    key={c.name}
                    className="rounded-2xl border border-stone-200/80 bg-surface-card p-4 transition duration-500 hover:-translate-y-0.5 hover:border-accent/30 dark:border-stone-700/70 dark:bg-stone-800/60"
                  >
                    <p className="text-xs font-semibold text-ink dark:text-white">
                      {c.name}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-muted dark:text-stone-400">
                      <ExternalLink
                        href={c.issuerHref}
                        className="hover:text-accent hover:underline"
                      >
                        {c.issuer}
                      </ExternalLink>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
