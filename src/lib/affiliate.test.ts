import { describe, expect, it } from "vitest";
import { destinationOf, resourceBySlug, resources } from "./resources";

describe("affiliate links", () => {
  it("rejects unknown slugs", () => {
    expect(resourceBySlug("evil-site")).toBeUndefined();
  });
  it("prefers affiliateUrl over url", () => {
    expect(destinationOf({ ...resources[0], affiliateUrl: "https://track.example/x" })).toBe("https://track.example/x");
    expect(destinationOf({ ...resources[0], affiliateUrl: undefined })).toBe(resources[0].url);
  });
  it("gives every product a unique slug", () => {
    expect(new Set(resources.map((r) => r.slug)).size).toBe(resources.length);
    expect(resourceBySlug("hoverair-versa")?.name).toBe("HoverAir Versa");
  });
});
