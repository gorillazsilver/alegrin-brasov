import { cn } from "@/lib/utils";

/**
 * Splits a line into words and letters for the "rotisor" entrance: each
 * letter turns in on a horizontal axis, like a chicken on the spit
 * (components/motion-scope.tsx plays it). Screen readers get the plain text.
 *
 * Words never break inside, so the layout is the same before and after.
 */
export function FlipText({
  text,
  className,
  as: Tag = "span",
  delay,
}: {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  /** Seconds before this line starts, for lines that follow another. */
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag className={cn("[perspective:600px]", className)} data-flip data-flip-delay={delay}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, c) => (
            <span key={c} className="ch inline-block origin-[50%_60%] [backface-visibility:hidden]">
              {char}
            </span>
          ))}
          {w < words.length - 1 ? <span className="inline-block w-[0.26em]" /> : null}
        </span>
      ))}
    </Tag>
  );
}
