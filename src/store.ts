/**
 * Where invoices are kept.
 *
 * An in-memory book, so the service can be read and tested without a database. The real service
 * sits on one; the interface is the same.
 */

import type { Invoice } from "./models.ts";

function compare(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export class InvoiceStore {
  private readonly invoices: Invoice[];

  constructor(invoices: Iterable<Invoice> = []) {
    this.invoices = [...invoices];
  }

  add(invoice: Invoice): void {
    this.invoices.push(invoice);
  }

  /** Every invoice, newest first. Invoices from the same day go by number, highest first. */
  newestFirst(): Invoice[] {
    return [...this.invoices].sort(
      (a, b) => compare(b.issuedOn, a.issuedOn) || compare(b.number, a.number),
    );
  }

  get size(): number {
    return this.invoices.length;
  }
}
