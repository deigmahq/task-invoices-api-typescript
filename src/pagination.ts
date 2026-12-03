/**
 * Paging for the list endpoints.
 *
 * A listing is already in order when it gets here; this module only cuts one page out of it.
 */

import { DEFAULT_PER_PAGE, HEAD_PAGES, MAX_PER_PAGE } from "./config/settings.ts";

/** The page size actually used: at least 1, at most MAX_PER_PAGE. */
export function clampPerPage(perPage: number): number {
  return Math.max(1, Math.min(Math.floor(perPage), MAX_PER_PAGE));
}

/** The items on one page of an ordered listing. Pages count from 1. */
export function paginate<T>(
  items: readonly T[],
  page: number,
  perPage: number = DEFAULT_PER_PAGE,
): T[] {
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("pages start at 1");
  }
  const size = clampPerPage(perPage);

  if (page <= HEAD_PAGES) {
    // The newest pages: cut straight from the head of the listing.
    const head = items.slice(0, HEAD_PAGES * size);
    return head.slice((page - 1) * size, page * size);
  }

  // Older pages: leave the head out, then step to the page that was asked for.
  const rest = items.slice(HEAD_PAGES * size);
  const offset = (page - HEAD_PAGES) * size;
  return rest.slice(offset, offset + size);
}
