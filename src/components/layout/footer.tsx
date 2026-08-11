import { profile } from "@/lib/data/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/60 px-6 py-12 text-center text-xs text-ink-muted dark:border-stone-800 dark:text-stone-400">
      <p className="font-serif italic text-sm text-ink dark:text-stone-200 mb-1">
        Francis Muthama — Software Developer & Systems Thinker
      </p>
      <p className="text-[11px] font-sans">
        © {year} {profile.fullName}. Built with Next.js & Tailwind CSS.
      </p>
    </footer>
  );
}
