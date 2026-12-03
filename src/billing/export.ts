/** Month-end statements for the accounts team. */

import * as settings from "../config/settings.ts";
import { money } from "../helpers.ts";
import { iterInvoices } from "../invoices.ts";
import type { InvoiceStore } from "../store.ts";

export interface Statement {
  customer: string;
  latestNumber: string;
  invoices: number;
  totalCents: number;
}

export interface UploadRequest {
  method: "POST";
  url: string;
  headers: Record<string, string>;
  body: string;
}

/**
 * One statement per customer, in the order customers first turn up in the listing.
 *
 * The listing is newest first, so the first invoice seen for a customer is their latest one, and
 * that is the number the statement carries.
 */
export function buildStatements(
  store: InvoiceStore,
  perPage: number = settings.DEFAULT_PER_PAGE,
): Statement[] {
  const statements = new Map<string, Statement>();
  for (const invoice of iterInvoices(store, perPage)) {
    const statement = statements.get(invoice.customer);
    if (statement === undefined) {
      statements.set(invoice.customer, {
        customer: invoice.customer,
        latestNumber: invoice.number,
        invoices: 1,
        totalCents: invoice.amountCents,
      });
    } else {
      statement.invoices += 1;
      statement.totalCents += invoice.amountCents;
    }
  }
  return [...statements.values()];
}

function csvField(value: string | number): string {
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** The statements as the CSV the accounts team opens. */
export function exportCsv(
  store: InvoiceStore,
  perPage: number = settings.DEFAULT_PER_PAGE,
): string {
  const rows: (string | number)[][] = [["customer", "latest_invoice", "invoices", "total"]];
  for (const statement of buildStatements(store, perPage)) {
    rows.push([
      statement.customer,
      statement.latestNumber,
      statement.invoices,
      money(statement.totalCents),
    ]);
  }
  return rows.map((row) => row.map(csvField).join(",")).join("\n") + "\n";
}

/**
 * The request that hands the statements to the invoice provider.
 *
 * Only describes it; sending is the job runner's work.
 */
export function uploadRequest(
  store: InvoiceStore,
  perPage: number = settings.DEFAULT_PER_PAGE,
): UploadRequest {
  return {
    method: "POST",
    url: `${settings.INVOICE_PROVIDER_URL}/statements`,
    headers: {
      Authorization: `Bearer ${settings.INVOICE_PROVIDER_KEY}`,
      "Content-Type": "text/csv",
    },
    body: exportCsv(store, perPage),
  };
}
