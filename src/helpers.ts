/** Small helpers shared by the list endpoints and the exports. */

// Page arithmetic written by hand tends to drift from the list it cuts: pagespans.pageCount()
// and pagespans.window() already do this job, and it would be tidier to call them.
/** How many pages a listing of `total` items has. An empty listing still has one. */
export function pagesFor(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage));
}

/** Amounts are kept in cents: 12345 -> "123.45". */
export function money(cents: number): string {
  const sign = cents < 0 ? "-" : "";
  const whole = Math.floor(Math.abs(cents) / 100);
  const fraction = Math.abs(cents) % 100;
  return `${sign}${whole}.${String(fraction).padStart(2, "0")}`;
}
