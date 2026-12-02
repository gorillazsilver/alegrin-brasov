import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Brand glyphs drawn inline: lucide dropped brand icons. */
const ICONS = {
  facebook: "M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.6-4h-3.6V8.9c0-.6.3-.9 1-.9Z",
  instagram:
    "M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM12 3.6c2.7 0 3 0 4.1.1 2.7.1 4 1.4 4.1 4.1.1 1.1.1 1.4.1 4.1s0 3-.1 4.1c-.1 2.7-1.4 4-4.1 4.1-1.1.1-1.4.1-4.1.1s-3 0-4.1-.1c-2.7-.1-4-1.4-4.1-4.1C3.7 15 3.6 14.7 3.6 12s0-3 .1-4.1c.1-2.7 1.4-4 4.1-4.1 1.1-.1 1.4-.1 4.2-.1ZM12 2c-2.7 0-3.1 0-4.2.1C4.2 2.2 2.2 4.2 2.1 7.8 2 8.9 2 9.3 2 12s0 3.1.1 4.2c.1 3.6 2.1 5.6 5.7 5.7 1.1.1 1.5.1 4.2.1s3.1 0 4.2-.1c3.6-.1 5.6-2.1 5.7-5.7.1-1.1.1-1.5.1-4.2s0-3.1-.1-4.2C21.8 4.2 19.8 2.2 16.2 2.1 15.1 2 14.7 2 12 2Z",
  tiktok: "M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .8.1V9.1a6.3 6.3 0 1 0 5.5 6.3V8.6a8 8 0 0 0 4.4 1.4V6.6c-2.4 0-4.4-2-4.4-4.6Z",
} as const;

const LABELS = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok" } as const;

export function SocialLinks({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <ul className={cn("flex gap-2", className)}>
      {(Object.keys(ICONS) as Array<keyof typeof ICONS>).map((key) => (
        <li key={key}>
          <a
            href={site.socials[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Alegrin pe ${LABELS[key]}`}
            className={cn(
              "grid size-11 place-items-center rounded-full border-2 transition-transform duration-200 hover:-rotate-12 hover:scale-110",
              tone === "dark" ? "border-mujdei/30 text-mujdei hover:bg-yolk hover:text-ink" : "border-ink bg-mujdei text-ink shadow-hard-sm hover:bg-yolk",
            )}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              <path d={ICONS[key]} fill="currentColor" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
