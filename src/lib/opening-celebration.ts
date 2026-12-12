export async function celebrateOpening() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const { default: confetti } = await import("canvas-confetti");
  const styles = getComputedStyle(document.documentElement);
  const colors = ["--celebration-mauve", "--celebration-olive", "--celebration-gold", "--celebration-ivory"].map((token) => styles.getPropertyValue(token).trim());
  const burst = () => {
    const options = { particleCount: 85, spread: 65, startVelocity: 48, gravity: 0.85, ticks: 260, scalar: 0.95, colors, zIndex: 100, disableForReducedMotion: true };
    void confetti({ ...options, angle: 60, origin: { x: 0, y: 0.72 } });
    void confetti({ ...options, angle: 120, origin: { x: 1, y: 0.72 } });
  };
  burst();
  window.setTimeout(burst, 500);
}