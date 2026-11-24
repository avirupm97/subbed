const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "Nov 10, 2026" */
export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}

/** "15h ago" within a day of `now`, otherwise the calendar date. */
export function formatRelativeDate(iso: string, now: string) {
  const hours = Math.floor((Date.parse(now) - Date.parse(iso)) / 3_600_000);
  if (hours >= 0 && hours < 24) return hours === 0 ? "Just now" : `${hours}h ago`;
  return formatDate(iso);
}
