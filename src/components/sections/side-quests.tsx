"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "@/lib/motion";
import { sideQuests } from "@/lib/data/site";
import { ExternalLink } from "@/components/ui/external-link";
import { useReducedMotionSafe } from "@/lib/hooks/use-reduced-motion-safe";

export function SideQuestsSection() {
  const reduceMotion = useReducedMotionSafe();
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  return (
    <section
      id="side-quests"
      className="scroll-mt-24 border-t border-stone-200/60 bg-stone-100/40 py-20 dark:border-stone-800 dark:bg-stone-900/30 md:py-28"
      aria-labelledby="side-quests-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-12 max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-label text-sage dark:text-sage-muted">
            PERSONALITY & PERSPECTIVE
          </p>
          <h2
            id="side-quests-heading"
            className="mt-2 font-serif text-3xl font-normal text-ink dark:text-white md:text-5xl"
          >
            Side <span className="italic text-accent">quests</span>
          </h2>
          <p className="mt-3 text-base text-ink-muted dark:text-stone-300 md:text-lg">
            Beyond the code repos and data models—the principles, hackathon risks, short films, and human moments that keep engineering creative.
          </p>
        </header>

        <motion.ul
          variants={reduceMotion ? undefined : staggerContainer}
          initial={false}
          whileInView={reduceMotion ? undefined : "show"}
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-6 md:grid-cols-2"
        >
          {sideQuests.map((item, i) => {
            const hasYoutube = "youtubeId" in item && Boolean(item.youtubeId);
            const youtubeId = hasYoutube ? (item as { youtubeId: string }).youtubeId : null;
            const isPlaying = youtubeId ? playingVideoId === youtubeId : false;
            const itemImage = "image" in item ? (item as { image: string; imageCaption?: string }).image : null;
            const itemCaption = "imageCaption" in item ? (item as { imageCaption?: string }).imageCaption : null;

            return (
              <motion.li
                key={item.title}
                variants={reduceMotion ? undefined : fadeIn}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="glass-card group flex flex-col justify-between rounded-3xl p-6 md:p-8 transition-colors duration-500 hover:border-accent/40 hover:shadow-warm-md"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 font-serif text-xs font-medium text-accent">
                      0{i + 1}
                    </span>
                    <h3 className="font-serif text-xl font-normal text-ink transition duration-300 group-hover:text-accent dark:text-white md:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted dark:text-stone-300 md:text-base">
                    {item.body}
                  </p>
                </div>

                {/* Team / Photo Attachment */}
                {itemImage && (
                  <div className="relative mt-6 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-100 shadow-sm dark:border-stone-800 dark:bg-stone-900">
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      <Image
                        src={itemImage}
                        alt={itemCaption ?? item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    {itemCaption && (
                      <div className="bg-stone-900/80 px-4 py-2 text-center text-xs font-medium text-stone-200 backdrop-blur-sm">
                        {itemCaption}
                      </div>
                    )}
                  </div>
                )}

                {/* Embedded YouTube Thumbnail / Video Frame */}
                {youtubeId && (
                  <div className="mt-6 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-900 shadow-sm dark:border-stone-800">
                    {isPlaying ? (
                      <div className="relative aspect-video w-full">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`}
                          title={item.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="absolute inset-0 h-full w-full border-0"
                        />
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingVideoId(youtubeId)}
                        className="group/video relative aspect-video w-full overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        aria-label={`Play short film video: ${item.title}`}
                      >
                        <Image
                          src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                          alt={`Thumbnail for ${item.title}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 500px"
                          className="object-cover transition-transform duration-500 group-hover/video:scale-105"
                          unoptimized
                        />
                        {/* Overlay shadow gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30 transition-opacity duration-300 group-hover/video:opacity-90" />

                        {/* Red Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="flex h-12 w-16 items-center justify-center rounded-2xl bg-red-600/90 text-white shadow-lg transition-all duration-300 group-hover/video:scale-110 group-hover/video:bg-red-600">
                            <svg
                              className="ml-0.5 h-6 w-6 fill-current"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>

                        {/* Title pill overlay at top left */}
                        <div className="absolute top-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                          Click to play inline
                        </div>
                      </button>
                    )}
                  </div>
                )}

                {"link" in item && item.link && (
                  <div className="mt-6 border-t border-stone-200/60 pt-4 dark:border-stone-800">
                    <ExternalLink
                      href={item.link.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-4 py-2 text-xs font-medium text-accent transition hover:bg-accent hover:text-white dark:bg-accent/20"
                    >
                      {item.link.label}
                    </ExternalLink>
                  </div>
                )}
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
