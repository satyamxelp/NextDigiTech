import { describe, expect, it } from "vitest";
import { allowInMemory } from "@/lib/memory-limit";

describe("in-memory rate limit", () => {
  it("blocks after the limit and opens again when the window ends", () => {
    const at = 1_000_000;
    expect([1, 2, 3].map(() => allowInMemory("k", 2, 60, at))).toEqual([true, true, false]);
    expect(allowInMemory("k", 2, 60, at + 61_000)).toBe(true);
  });
});
