import { describe, expect, it } from "vitest";

import { handle } from "../src/http.ts";
import { makeStore } from "./fixtures.ts";

function get(count: number, url: string) {
  const response = handle(makeStore(count), { method: "GET", url });
  const isJson = response.headers["content-type"]?.startsWith("application/json") ?? false;
  return { ...response, json: isJson ? JSON.parse(response.body) : null };
}

describe("GET /invoices", () => {
  it("answers with the page and the numbers to page on", () => {
    const { status, json } = get(30, "/invoices?page=2&per_page=10");
    expect(status).toBe(200);
    expect([json.page, json.per_page, json.total, json.pages]).toEqual([2, 10, 30, 3]);
    expect(json.items).toHaveLength(10);
    expect(json.span).toEqual({ from: 11, to: 20 });
  });

  it("starts at the first page with the default page size", () => {
    const { json } = get(30, "/invoices");
    expect([json.page, json.per_page, json.items.length]).toEqual([1, 25, 25]);
  });

  it("refuses a page that is not a whole number from 1", () => {
    for (const query of ["page=0", "page=two", "per_page=-5", "page=1.5"]) {
      expect(get(30, `/invoices?${query}`).status).toBe(400);
    }
  });
});

describe("the other routes", () => {
  it("serves the statements as csv", () => {
    const { status, headers, body } = get(14, "/statements.csv");
    expect(status).toBe(200);
    expect(headers["content-type"]).toContain("text/csv");
    expect(body.split("\n")[0]).toBe("customer,latest_invoice,invoices,total");
  });

  it("answers 404 for a path it does not have and 405 for a method it does not take", () => {
    expect(get(3, "/customers").status).toBe(404);
    expect(handle(makeStore(3), { method: "POST", url: "/invoices" }).status).toBe(405);
  });
});
