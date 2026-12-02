/*
 * Opening hours, Europe/Bucharest time. Index 0 is Sunday, as in Date.getDay().
 * From the old contact page: Mon–Fri 10–20, Sat–Sun 10–19.
 */
export const HOURS: ReadonlyArray<readonly [open: number, close: number]> = [
  [10, 19],
  [10, 20],
  [10, 20],
  [10, 20],
  [10, 20],
  [10, 20],
  [10, 19],
];

export const HOURS_ROWS = [
  { days: "Luni – Vineri", time: "10:00 – 20:00" },
  { days: "Sâmbătă – Duminică", time: "10:00 – 19:00" },
] as const;

const DAY_NAMES = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];

/** Day and fractional hour right now in Brașov, whatever the visitor's timezone. */
function bucharestNow(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Bucharest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: Number(get("hour")) + Number(get("minute")) / 60 };
}

export type OpenState =
  | { open: true; label: string }
  | { open: false; label: string };

/** "Deschis acum · până la 20:00" or "Închis · deschidem mâine la 10:00". */
export function openState(now = new Date()): OpenState {
  const { day, hour } = bucharestNow(now);
  const [open, close] = HOURS[day];
  if (hour >= open && hour < close) {
    const left = close - hour;
    return {
      open: true,
      label: left <= 1 ? `Deschis · mai avem ${Math.max(1, Math.round(left * 60))} min` : `Deschis acum · până la ${close}:00`,
    };
  }
  if (hour < open) return { open: false, label: `Închis · deschidem azi la ${open}:00` };
  const next = (day + 1) % 7;
  return { open: false, label: `Închis · deschidem ${next === (day + 1) % 7 ? "mâine" : DAY_NAMES[next]} la ${HOURS[next][0]}:00` };
}

/** Today's index, for highlighting the row in the hours table. */
export function todayIndex(now = new Date()) {
  return bucharestNow(now).day;
}
