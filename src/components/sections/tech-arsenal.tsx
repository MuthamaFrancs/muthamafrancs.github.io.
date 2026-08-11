"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { techCategories, techIconSrc } from "@/lib/data/site";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

export function TechArsenalSection() {
  const reduceMotion = useReducedMotionSafe();

  return (
    <section
      id="tech"
      className="scroll-mt-24 border-t border-stone-200/60 bg-stone-100/40 py-20 dark:border-stone-800 dark:bg-stone-900/30 md:py-28"
      aria-labelledby="tech-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-14 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
            CAPABILITIES & TOOLING
          </p>
          <h2
            id="tech-heading"
            className="mt-2 font-serif text-3xl font-normal text-ink dark:text-white md:text-5xl"
          >
            Tech <span className="italic text-accent">&</span> practical skills
          </h2>
          <p className="mt-3 text-base text-ink-muted dark:text-stone-300 md:text-lg">
            Here are some of the fields I have interacted with and the tools used in the process ...
          </p>
        </header>

        <motion.div
          variants={reduceMotion ? undefined : staggerContainer}
          initial={false}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-8 md:grid-cols-2"
        >
          {techCategories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={reduceMotion ? undefined : fadeIn}
              className="glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-xl font-normal text-ink dark:text-white md:text-2xl">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs text-ink-muted dark:text-stone-400">
                  {cat.subtitle}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="inline-flex items-center gap-2 rounded-2xl border border-stone-300/60 bg-surface-card px-3.5 py-2 text-xs font-medium text-ink shadow-sm transition hover:border-accent/40 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200"
                  >
                    <Image
                      src={techIconSrc(tool.slug)}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0 object-contain dark:invert-[0.15]"
                    />
                    <span>{tool.name}</span>
                    {tool.note && (
                      <span className="text-[10px] text-ink-muted/80 dark:text-stone-400 font-normal">
                        · {tool.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
