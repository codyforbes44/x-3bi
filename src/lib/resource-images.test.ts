import { describe, expect, it } from "vitest";
import { resources } from "./resources";

describe("resource images", () => {
  it("serves every product photo from the image host with alt text", () => {
    const withImg = resources.filter((r) => r.image);
    expect(withImg.length).toBe(11);
    for (const r of withImg) {
      expect(r.image).toMatch(/^\/__l5e\/assets-v1\//);
      expect(r.imageAlt?.length).toBeGreaterThan(0);
    }
  });
});
