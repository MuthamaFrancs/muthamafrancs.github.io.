"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { profile } from "@/lib/data/site";
import { ExternalLink } from "@/components/ui/external-link";
import { HandDrawnUnderline } from "@/components/ui/hand-drawn-underline";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

export function HeroSection() {
  const reduceMotion = useReducedMotionSafe();

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
      aria-labelledby="hero-heading"
    >

      <motion.div
        variants={reduceMotion ? undefined : staggerContainer}
        initial={false}
        whileInView={reduceMotion ? undefined : "show"}
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto flex max-w-6xl flex-col items-start gap-12 px-6 lg:flex-row lg:items-center lg:gap-16"
      >
        <motion.div
          variants={reduceMotion ? undefined : fadeIn}
          className="max-w-2xl flex-1"
        >
          {/* Eyebrow */}
          <p className="mb-4 text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
            INTRODUCTION
          </p>

          {/* Headline - Editorial Serif with animated hand-drawn underline */}
          <h1
            id="hero-heading"
            className="font-serif text-4xl font-normal leading-[1.1] text-ink dark:text-white sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m{" "}
            <span className="relative inline-block text-accent">
              Francis
              <HandDrawnUnderline />
            </span>
            .
          </h1>

          {/* Subhead - Clean Grotesk */}
          <p className="mt-3 text-base font-medium text-ink-muted dark:text-stone-300 md:text-lg">
            {profile.title}
          </p>

          {/* First Person Conversational Intro Paragraphs */}
          <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted dark:text-stone-300 md:text-lg">
            <p>
              {profile.headline}
            </p>
            <p>
              {profile.bio}
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white shadow-warm transition duration-300 hover:bg-accent-hover active:scale-[0.98]"
            >
              View projects
            </a>
            <ExternalLink
              href={profile.cvUrl}
              className="inline-flex items-center justify-center rounded-full border border-stone-300/80 bg-surface-card px-7 py-3.5 text-sm font-medium text-ink shadow-sm transition duration-300 hover:border-accent/40 hover:bg-white dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700"
            >
              Professional CV
            </ExternalLink>
            <a
              href="#connect"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("connect")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center justify-center rounded-full px-4 py-3.5 text-sm font-medium text-ink-muted underline-offset-4 transition hover:text-accent hover:underline dark:text-stone-300"
            >
              Let&apos;s connect ↗
            </a>
          </div>
        </motion.div>

        {/* Photo Card with Ambient Doodle Aura */}
        <motion.div
          variants={reduceMotion ? undefined : fadeIn}
          className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-md"
        >
          {/* Subtle glowing backdrop halo blending accent & sage colors */}
          <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-accent/25 via-sage/20 to-accent/15 blur-2xl opacity-70 dark:opacity-50 transition-opacity duration-500" />

            <div className="relative aspect-square overflow-hidden rounded-full shadow-warm-md ring-1 ring-black/5 dark:ring-white/10">
              <Image
                src={profile.profileImage}
                alt={`Portrait of ${profile.fullName}`}
                fill
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 420px"
                priority
              />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
