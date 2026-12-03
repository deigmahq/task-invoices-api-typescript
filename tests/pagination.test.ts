import { describe, expect, it } from "vitest";

import { paginate } from "../src/pagination.ts";

const ITEMS = Array.from({ length: 30 }, (_, k) => k + 1);
const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, k) => from + k);

describe("paginate", () => {
  it("second page follows the first", () => {
    expect(paginate(ITEMS, 2, 10)).toEqual(range(11, 20));
  });

  it("second page can be short", () => {
    expect(paginate(ITEMS.slice(0, 15), 2, 10)).toEqual([11, 12, 13, 14, 15]);
  });
});
