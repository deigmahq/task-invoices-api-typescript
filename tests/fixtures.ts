import { sampleBook } from "../src/sample.ts";
import type { InvoiceStore } from "../src/store.ts";

/** A store of `count` invoices: INV-0001 upwards, one a day, customers in turn. */
export function makeStore(count: number): InvoiceStore {
  return sampleBook(count);
}
