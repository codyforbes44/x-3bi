import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AMAZON_ASSOCIATES_ENABLED } from "./affiliate-note";
import { resources, resourceSections } from "./resources";

const routesDir = fileURLToPath(new URL("../routes", import.meta.url));

describe("resources", () => {
  it("has 5 featured partners and 6 more to explore", () => {
    expect(resources.filter((r) => r.section === "featured")).toHaveLength(5);
    expect(resources.filter((r) => r.section === "explore")).toHaveLength(6);
    expect(resources).toHaveLength(11);
  });

  it("no longer lists Therabot", () => {
    expect(resources.some((r) => r.slug === "therabot" || /therabot/i.test(`${r.name} ${r.maker} ${r.url}`))).toBe(false);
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

  it("points each product at the exact page Cody gave", () => {
    const urls: Record<string, string> = Object.fromEntries(resources.map((r) => [r.slug, r.url]));
    expect(urls["hoverair-versa"]).toBe("https://hoverair.com/pages/versa");
    expect(urls["embr-wave-2"]).toBe("https://embrlabs.com/products/embr-wave-2");
    expect(urls["nike-x-hyperice-hyperslides"]).toBe("https://hyperice.com/products/hyperslide-black");
    expect(urls["ecoflow-power-hat"]).toBe("https://us.ecoflow.com/products/solar-power-hat");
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

describe("Amazon Associates claim", () => {
  it("stays switched off while the account is inactive", () => {
    expect(AMAZON_ASSOCIATES_ENABLED).toBe(false);
  });

  it("is not stated on any page", () => {
    const pages = readdirSync(routesDir).filter((f) => /\.(tsx|ts)$/.test(f));
    const claiming = pages.filter((f) =>
      readFileSync(join(routesDir, f), "utf8").includes("As an Amazon Associate"),
    );
    expect(claiming).toEqual([]);
  });
});
