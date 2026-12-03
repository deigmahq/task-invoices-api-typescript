/** Which numbers a page covers: page 3 of 45 at 10 per page is items 21 to 30. */

export interface Span {
  readonly from: number;
  readonly to: number;
}

/** The first and last item number on `page`, counting from 1; 0 and 0 when the page is empty. */
export function spanOf(page: number, perPage: number, total: number): Span {
  const start = (page - 1) * perPage;
  if (start >= total) {
    return { from: 0, to: 0 };
  }
  return { from: start + 1, to: Math.min(start + perPage, total) };
}
