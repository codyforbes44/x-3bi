import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PHONE_DISPLAY, PHONE_SMS, PHONE_TEL } from "./contact";

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.(ts|tsx)$/.test(n) ? [p] : [];
  });
}

describe("phone number", () => {
  it("is 580-217-8444", () => {
    expect(PHONE_DISPLAY).toBe("580-217-8444");
    expect(PHONE_TEL).toBe("tel:+15802178444");
    expect(PHONE_SMS).toBe("sms:+15802178444");
  });
  it("old number 580-238-4777 appears nowhere in the site", () => {
    const hits = files("src").filter((f) => !f.endsWith("contact.test.ts") && /238-?4777/.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
