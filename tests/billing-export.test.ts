import { describe, expect, it } from "vitest";

import { buildStatements, exportCsv, uploadRequest } from "../src/billing/export.ts";
import * as settings from "../src/config/settings.ts";
import { makeStore } from "./fixtures.ts";

describe("month-end statements", () => {
  it("makes one statement per customer with their latest invoice", () => {
    const statements = buildStatements(makeStore(14), 10);
    expect(
      statements.map((s) => [s.customer, s.latestNumber, s.invoices, s.totalCents]),
    ).toEqual([
      ["Birch & Co", "INV-0014", 5, 40_000],
      ["Acme Ltd", "INV-0013", 5, 35_000],
      ["Cobalt GmbH", "INV-0012", 4, 30_000],
    ]);
  });

  it("lists customers in the csv in the order they first turn up", () => {
    expect(exportCsv(makeStore(14), 10)).toBe(
      "customer,latest_invoice,invoices,total\n" +
        "Birch & Co,INV-0014,5,400.00\n" +
        "Acme Ltd,INV-0013,5,350.00\n" +
        "Cobalt GmbH,INV-0012,4,300.00\n",
    );
  });

  it("carries the csv and the provider credentials in the upload", () => {
    const request = uploadRequest(makeStore(14), 10);
    expect(request.method).toBe("POST");
    expect(request.url.startsWith(settings.INVOICE_PROVIDER_URL)).toBe(true);
    expect(request.headers).toEqual({
      Authorization: `Bearer ${settings.INVOICE_PROVIDER_KEY}`,
      "Content-Type": "text/csv",
    });
    expect(request.body).toBe(exportCsv(makeStore(14), 10));
  });
});
