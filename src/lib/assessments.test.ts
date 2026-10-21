import { describe, expect, it } from "vitest";
import { assessments } from "./assessments";

describe("assessments", () => {
  it("lists the Intel ME assessment first", () => {
    expect(assessments[0]?.slug).toBe("intel-management-engine-csme");
  });
});
