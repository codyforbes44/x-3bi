import { describe, expect, it } from "vitest";
import { resources, resourceSections } from "./resources";

describe("resources", () => {
  it("has 5 featured partners and 7 more to explore", () => {
    expect(resources.filter((r) => r.section === "featured")).toHaveLength(5);
    expect(resources.filter((r) => r.section === "explore")).toHaveLength(7);
    expect(resources).toHaveLength(12);
  });

  it("names the featured partners in the order Cody gave", () => {
    expect(resources.filter((r) => r.section === "featured").map((r) => r.name)).toEqual([
      "HoverAir Versa",
      "Roborock Saros Z70",
      "Khadas Mind",
      "Nike x Hyperice HyperSlides",
      "EcoFlow Power Hat",
    ]);
  });

  it("gives every entry a maker, a blurb, and a plain https link with no tracking", () => {
    for (const r of resources) {
      expect(r.maker.length).toBeGreaterThan(0);
      expect(r.blurb.length).toBeGreaterThan(0);
      expect(r.url.startsWith("https://")).toBe(true);
      expect(r.url).not.toMatch(/[?#]/);
      expect(resourceSections.map((s) => s.key)).toContain(r.section);
    }
  });

  it("keeps prices and commission talk out of the copy", () => {
    const text = resources.map((r) => `${r.name} ${r.maker} ${r.blurb}`).join(" ").toLowerCase();
    expect(text).not.toContain("commission");
    expect(text).not.toMatch(/\$\d/);
  });
});
