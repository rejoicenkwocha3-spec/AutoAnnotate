/** Procedural topographic contour art (SVG), echoing the layered-line hero treatment of the reference. */
export function Contour({ rings = 38, color = '#a0afee', opacity = 0.55, seed = 1, className = '', stroke = 1, cx = 500, cy = 500, spread = 9 }:
  { rings?: number; color?: string; opacity?: number; seed?: number; className?: string; stroke?: number; cx?: number; cy?: number; spread?: number }) {
  const paths: string[] = [];
  for (let i = 1; i <= rings; i++) {
    const r0 = i * spread + 20, pts: string[] = [];
    for (let a = 0; a <= 360; a += 4) {
      const t = (a * Math.PI) / 180;
      const wob = Math.sin(t * 2 + seed) * 0.16 + Math.sin(t * 3 - seed * 1.7) * 0.09 + Math.cos(t * 5 + seed) * 0.035 * (i / rings);
      const r = r0 * (1 + wob) + Math.sin(t * 2 + i * 0.08) * 6;
      pts.push(`${(cx + Math.cos(t) * r * 1.25).toFixed(1)},${(cy + Math.sin(t) * r).toFixed(1)}`);
    }
    paths.push('M' + pts.join('L') + 'Z');
  }
  return (
    <svg viewBox="0 0 1000 1000" className={className} fill="none" aria-hidden preserveAspectRatio="xMidYMid slice">
      {paths.map((d, i) => <path key={i} d={d} stroke={color} strokeWidth={stroke} strokeOpacity={opacity * (0.35 + 0.65 * (1 - i / rings))} />)}
    </svg>
  );
}

/** "Autonomy Horizon" style diagram: ruled slope on one side, contour mass on the other. */
export function HorizonArt({ className = '' }: { className?: string }) {
  const L = Array.from({ length: 14 }, (_, i) => i);
  const R = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 900 520" className={className} fill="none" aria-hidden>
      <line x1="450" y1="10" x2="450" y2="500" stroke="#fff" strokeWidth="1.5" />
      {L.map(i => <line key={i} x1="80" y1={280 + i * 17} x2="450" y2={60 + i * 15} stroke="#a0afee" strokeWidth={i < 6 ? 2.4 : 1.4} strokeOpacity={1 - i * 0.045} />)}
      {R.map(i => <path key={i} d={`M${470 + i * 9},500 C${470 + i * 9},330 ${480 + i * 6},300 ${505 + i * 10},260 C${530 + i * 12},210 ${560 + i * 14},120 ${640 + i * 10},110 C${760 + i * 6},110 ${830 - i * 3},250 ${790 - i * 2},330 C${770 - i * 6},400 ${700 - i * 4},470 ${680 - i * 4},500`} stroke="#a0afee" strokeWidth="1.5" strokeOpacity={1 - i * 0.06} />)}
      <polygon points="450,498 360,520 540,520" fill="#a0afee" fillOpacity=".5" />
    </svg>
  );
}
