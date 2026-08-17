"use client";

import { publicAsset } from "@/lib/data/site";

interface DoodleBackgroundProps {
  className?: string;
}

export function DoodleBackground({ className = "" }: DoodleBackgroundProps) {
  const doodleUrl = publicAsset("/assets/images/doodle-pattern.png");

  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 w-full h-full overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {/* Pristine, Uniform Line-Art Doodle Wallpaper Layer across the ENTIRE page */}
      <div
        className="absolute inset-0 w-full h-full bg-repeat transition-opacity duration-700 opacity-[0.08] invert mix-blend-multiply dark:opacity-[0.16] dark:invert-0 dark:mix-blend-screen"
        style={{
          backgroundImage: `url(${doodleUrl})`,
          backgroundSize: "480px 480px",
          backgroundPosition: "center top",
        }}
      />
    </div>
  );
}
