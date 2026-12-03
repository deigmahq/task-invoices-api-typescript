/** A sample book, for running the service locally and for the tests. */

import type { Invoice } from "./models.ts";
import { InvoiceStore } from "./store.ts";

export const CUSTOMERS = ["Acme Ltd", "Birch & Co", "Cobalt GmbH"] as const;

function dayAfterStart(offset: number): string {
  return new Date(Date.UTC(2026, 2, 1 + offset)).toISOString().slice(0, 10);
}

/** `count` invoices: INV-0001 upwards, one a day, customers in turn. */
export function sampleBook(count: number): InvoiceStore {
  const invoices: Invoice[] = [];
  for (let k = 1; k <= count; k += 1) {
    invoices.push({
      number: `INV-${String(k).padStart(4, "0")}`,
      customer: CUSTOMERS[(k - 1) % CUSTOMERS.length] as string,
      issuedOn: dayAfterStart(k - 1),
      amountCents: 1000 * k,
    });
  }
  return new InvoiceStore(invoices);
}
