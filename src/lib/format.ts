/** Format an ISO-ish date string to "Aug 21, 2020". Returns "" if unparseable. */
export function formatDate(date?: string): string {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
