/** Four numbers from the old homepage, counted up as they arrive. */
const STATS = [
  { value: 2002, suffix: "", label: "anul în care am pornit rotisorul", tone: "bg-yolk text-ink", rotate: "-rotate-2" },
  { value: 24, suffix: "+", label: "ani cu aceeași rețetă", tone: "bg-crimson text-mujdei", rotate: "rotate-1" },
  { value: 100, suffix: "%", label: "pui românesc, de la avicole din țară", tone: "bg-mujdei text-ink", rotate: "-rotate-1" },
  { value: 2, suffix: "h", label: "în rotisor. Nu-l grăbim niciodată.", tone: "bg-ink text-yolk", rotate: "rotate-2" },
];

export function Stats() {
  return (
    <section aria-label="Alegrin în cifre" className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {STATS.map((stat) => (
          <li key={stat.label} data-drop className={`card flex flex-col justify-between gap-6 p-5 md:p-7 ${stat.tone} ${stat.rotate}`}>
            <p className="type-h1 tabular-nums">
              <span data-count={stat.value}>{stat.value}</span>
              {stat.suffix}
            </p>
            <p className="text-[0.95rem] leading-snug font-extrabold">{stat.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
