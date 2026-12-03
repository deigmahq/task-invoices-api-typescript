/** Listing invoices for the accounts API. */

import { DEFAULT_PER_PAGE } from "./config/settings.ts";
import { pagesFor } from "./helpers.ts";
import type { Invoice } from "./models.ts";
import { clampPerPage, paginate } from "./pagination.ts";
import type { InvoiceStore } from "./store.ts";

export interface InvoicePage {
  readonly page: number;
  readonly perPage: number;
  readonly total: number;
  readonly pages: number;
  readonly items: Invoice[];
}

/** One page of the listing, newest invoice first, with the numbers a client needs to page on. */
export function listInvoices(
  store: InvoiceStore,
  page: number = 1,
  perPage: number = DEFAULT_PER_PAGE,
): InvoicePage {
  const size = clampPerPage(perPage);
  const invoices = store.newestFirst();
  return {
    page,
    perPage: size,
    total: invoices.length,
    pages: pagesFor(invoices.length, size),
    items: paginate(invoices, page, size),
  };
}

/** Every invoice, one page after another, in listing order. */
export function* iterInvoices(
  store: InvoiceStore,
  perPage: number = DEFAULT_PER_PAGE,
): Generator<Invoice> {
  let page = 1;
  while (true) {
    const { items } = listInvoices(store, page, perPage);
    if (items.length === 0) {
      return;
    }
    yield* items;
    page += 1;
  }
}
