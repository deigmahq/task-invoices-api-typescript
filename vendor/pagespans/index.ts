/** Page arithmetic: window() and pageCount(). */

export const version = "0.2.0";

/** Pages needed for `total` items, at least one. */
export function pageCount(total: number, perPage: number): number {
  if (perPage < 1) {
    throw new RangeError("perPage starts at 1");
  }
  return Math.max(1, Math.ceil(total / perPage));
}

/** The slice of an ordered sequence that holds `page`. Pages count from 1. */
export function window(page: number, perPage: number): { start: number; end: number } {
  if (page < 1 || perPage < 1) {
    throw new RangeError("page and perPage start at 1");
  }
  const start = (page - 1) * perPage;
  return { start, end: start + perPage };
}
