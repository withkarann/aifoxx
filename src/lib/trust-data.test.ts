import { describe, expect, it } from "vitest";
import { TrustReportSchema } from "@/types/trust";

const reports = import.meta.glob("../data/trust/*.json", { eager: true, import: "default" });

describe("trust report data", () => {
  // A report that does not match its shape is shown to visitors as an error
  // instead of the report, so every published report has to pass.
  it("matches the report shape for every vendor", () => {
    expect(Object.keys(reports).length).toBeGreaterThan(0);

    const faults = Object.entries(reports).flatMap(([path, report]) => {
      const parsed = TrustReportSchema.safeParse(report);
      if (parsed.success) return [];
      return parsed.error.issues.map((issue) => `${path} ${issue.path.join(".")}: ${issue.message}`);
    });

    expect(faults).toEqual([]);
  });
});
