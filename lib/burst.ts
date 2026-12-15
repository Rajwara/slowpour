/** Scalloped badge shape, used as clip-path via the --burst CSS variable. */
export const BURST = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    const r = 46 + 4 * Math.cos(a * 14);
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`);
  }
  return `polygon(${pts.join(",")})`;
})();
