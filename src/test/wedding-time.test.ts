import { describe, expect, it } from "vitest";
import { remainingWeddingTime, weddingTime } from "@/lib/wedding-time";

describe("Wedding countdown", () => {
  it("counts down to December 20, 2026 at 11 AM in India", () => {
    expect(weddingTime.toISOString()).toBe("2026-12-20T05:30:00.000Z");
    expect(remainingWeddingTime(Date.parse("2026-12-19T05:30:00Z"))).toBe(86_400_000);
  });
  it("stays at zero after the ceremony begins", () => {
    expect(remainingWeddingTime(Date.parse("2026-12-20T06:00:00Z"))).toBe(0);
  });
});