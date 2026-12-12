export const weddingTime = new Date("2026-12-20T11:00:00+05:30");

export function remainingWeddingTime(now: number) {
  return Math.max(0, weddingTime.getTime() - now);
}