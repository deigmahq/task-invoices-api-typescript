import { describe, expect, it } from "vitest";

import { iterInvoices, listInvoices } from "../src/invoices.ts";
import { makeStore } from "./fixtures.ts";

describe("listInvoices", () => {
  it("says how many invoices and pages a listing has", () => {
    const page = listInvoices(makeStore(30), 1, 10);
    expect([page.total, page.pages, page.perPage]).toEqual([30, 3, 10]);
    expect(page.items).toHaveLength(10);
  });

  it("does not repeat the first page on the second", () => {
    const store = makeStore(30);
    const first = new Set(listInvoices(store, 1, 10).items.map((i) => i.number));
    const second = listInvoices(store, 2, 10).items.map((i) => i.number);
    expect(second).toHaveLength(10);
    expect(second.some((number) => first.has(number))).toBe(false);
  });

  it("cuts a page size above the limit back", () => {
    const page = listInvoices(makeStore(5), 1, 1000);
    expect(page.perPage).toBe(100);
    expect(page.items).toHaveLength(5);
  });

  it("gives an empty book one empty page", () => {
    const page = listInvoices(makeStore(0));
    expect([page.total, page.pages, page.items]).toEqual([0, 1, []]);
  });
});

describe("iterInvoices", () => {
  it("yields every invoice of a short book once", () => {
    const numbers = [...iterInvoices(makeStore(14), 10)].map((i) => i.number);
    expect(numbers).toHaveLength(14);
    expect(new Set(numbers).size).toBe(14);
  });
});
