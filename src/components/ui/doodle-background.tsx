"use client";

import { publicAsset } from "@/lib/data/site";

interface DoodleBackgroundProps {
  className?: string;
  variant?: "hero" | "full" | "section";
}

export function DoodleBackground({
  className = "",
  variant = "full",
}: DoodleBackgroundProps) {
  const doodleUrl = publicAsset("/assets/images/doodle-pattern.png");

  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 w-full h-full overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Dynamic Line-Art Doodle Wallpaper Layer spanning the entire page */}
      <div
        className="absolute inset-0 w-full h-full bg-repeat transition-opacity duration-700 opacity-[0.08] invert mix-blend-multiply dark:opacity-[0.16] dark:invert-0 dark:mix-blend-screen"
        style={{
          backgroundImage: `url(${doodleUrl})`,
          backgroundSize: variant === "hero" ? "480px 480px" : "540px 540px",
          backgroundPosition: "center top",
        }}
      />

      {/* Top Ambient Glow Gradient */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-accent/15 via-sage/10 to-transparent dark:from-accent/20 dark:via-sage/10 dark:to-transparent opacity-70" />

      {/* Hero-specific vignette highlight */}
      {variant === "hero" && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_20%,var(--tw-gradient-stops))] from-transparent via-surface/70 to-surface dark:via-stone-900/80 dark:to-stone-900" />
      )}

      {/* Bottom Ambient Glow Gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[400px] bg-gradient-to-t from-accent/10 via-sage/5 to-transparent dark:from-accent/15 dark:to-transparent opacity-60" />
    </div>
  );
}
