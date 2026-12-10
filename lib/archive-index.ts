export const ARCHIVE_INDEX_WINDOW_DAYS = 90;

/**
 * Returns true if a YYYY-MM-DD puzzle date falls within the recent rolling
 * index window (default 90 days).
 *
 * Used for third-party daily answer archives (NYT and LinkedIn games) so
 * older zero-traffic date pages stay accessible to visitors while outputting
 * `noindex, follow` and staying out of sitemap.xml. Original Minute Cryptic
 * (EN & ES) date pages are NOT filtered by this window.
 */
export function isWithinArchiveIndexWindow(
  dateStr: string,
  days: number = ARCHIVE_INDEX_WINDOW_DAYS
): boolean {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  const cutoff = new Date();
  cutoff.setUTCHours(0, 0, 0, 0);
  cutoff.setUTCDate(cutoff.getUTCDate() - days);
  return parsed.getTime() >= cutoff.getTime();
}
