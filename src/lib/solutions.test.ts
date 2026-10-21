import { describe, expect, it } from "vitest";
import { solutions } from "./solutions";

describe("solutions ordering", () => {
  it("tools render alphabetically by name", () => {
    const names = solutions.map((s) => s.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" })));
  });
});
