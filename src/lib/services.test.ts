import { describe, expect, it } from "bun:test";
import { priceOf } from "./services";

describe("service pricing", () => {
  it("AI Setup & Training is $95 per hour", () => expect(priceOf("ai-setup")).toEqual({ price: "$95", unit: "per hour" }));
  it("Websites start at $1,250 per project", () => expect(priceOf("websites")).toEqual({ price: "Starting at $1,250", unit: "per project" }));
  it("Custom apps are $95 per hour", () => expect(priceOf("custom-apps")).toEqual({ price: "$95", unit: "per hour" }));
  it("Automation is $95 per hour", () => expect(priceOf("automation")).toEqual({ price: "$95", unit: "per hour" }));
  it("Security checkup is from $500", () => expect(priceOf("security")).toEqual({ price: "From $500", unit: "per checkup" }));
  it("Social starts at $500 per month", () => expect(priceOf("social")).toEqual({ price: "Starting at $500", unit: "per month" }));
});
