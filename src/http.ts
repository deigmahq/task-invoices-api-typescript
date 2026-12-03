/** The service's routes, as a function from a request to a response. */

import { exportCsv } from "./billing/export.ts";
import { DEFAULT_PER_PAGE } from "./config/settings.ts";
import { money } from "./helpers.ts";
import type { Invoice } from "./models.ts";
import { listInvoices } from "./invoices.ts";
import { spanOf } from "./pagespan.ts";
import type { InvoiceStore } from "./store.ts";

export interface HttpRequest {
  method: string;
  url: string;
}

export interface HttpResponse {
  status: number;
  headers: Record<string, string>;
  body: string;
}

function json(status: number, body: unknown): HttpResponse {
  return {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  };
}

/** A whole number of at least 1, or null when the text is anything else. */
function positiveInt(text: string | null, fallback: number): number | null {
  if (text === null) {
    return fallback;
  }
  return /^[1-9][0-9]*$/.test(text) ? Number(text) : null;
}

function present(invoice: Invoice) {
  return {
    number: invoice.number,
    customer: invoice.customer,
    issued_on: invoice.issuedOn,
    amount: money(invoice.amountCents),
  };
}

export function handle(store: InvoiceStore, request: HttpRequest): HttpResponse {
  const url = new URL(request.url, "http://localhost");
  if (request.method !== "GET") {
    return json(405, { error: "method not allowed" });
  }

  if (url.pathname === "/invoices") {
    const page = positiveInt(url.searchParams.get("page"), 1);
    const perPage = positiveInt(url.searchParams.get("per_page"), DEFAULT_PER_PAGE);
    if (page === null || perPage === null) {
      return json(400, { error: "page and per_page are whole numbers from 1" });
    }
    const listing = listInvoices(store, page, perPage);
    return json(200, {
      page: listing.page,
      per_page: listing.perPage,
      total: listing.total,
      pages: listing.pages,
      span: spanOf(listing.page, listing.perPage, listing.total),
      items: listing.items.map(present),
    });
  }

  if (url.pathname === "/statements.csv") {
    return {
      status: 200,
      headers: { "content-type": "text/csv; charset=utf-8" },
      body: exportCsv(store),
    };
  }

  return json(404, { error: "not found" });
}
