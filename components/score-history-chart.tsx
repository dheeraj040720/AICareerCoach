import { resumeScoreHistory } from "@/lib/data";

type Point = { x: number; y: number; month: string; score: number };

function smoothPath(points: Point[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

export function ScoreHistoryChart({
  data = resumeScoreHistory,
}: {
  data?: { month: string; score: number }[];
}) {
  const W = 780;
  const H = 300;
  const padX = 34;
  const padTop = 40;
  const padBottom = 48;
  const min = 50;
  const max = 90;
  const innerW = W - padX * 2;
  const innerH = H - padTop - padBottom;

  const points: Point[] = data.map((d, i) => ({
    x: padX + (data.length === 1 ? 0 : (i * innerW) / (data.length - 1)),
    y: padTop + (1 - (d.score - min) / (max - min)) * innerH,
    month: d.month,
    score: d.score,
  }));

  const line = smoothPath(points);
  const area = `${line} L ${points[points.length - 1].x} ${padTop + innerH} L ${points[0].x} ${
    padTop + innerH
  } Z`;
  const gridLines = [0, 1, 2, 3].map((k) => padTop + (innerH / 3) * k);
  const last = points[points.length - 1];
  const tipX = Math.max(padX, last.x - 150);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full animate-fade-in"
      role="img"
      aria-label="Resume score over the last six months"
    >
      <defs>
        <linearGradient id="scoreArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#157C7C" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#157C7C" stopOpacity="0" />
        </linearGradient>
      </defs>

      {gridLines.map((y, k) => (
        <line key={k} x1={padX} x2={W - padX} y1={y} y2={y} stroke="#1B2B4B" strokeOpacity="0.07" />
      ))}

      <path d={area} fill="url(#scoreArea)" />
      <path
        d={line}
        fill="none"
        stroke="#157C7C"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {points.map((p) => (
        <circle key={p.month} cx={p.x} cy={p.y} r="4.5" fill="#fff" stroke="#157C7C" strokeWidth="2.5" />
      ))}

      {points.map((p) => (
        <text
          key={p.month}
          x={p.x}
          y={H - 14}
          textAnchor="middle"
          fontSize="12"
          fill="#66718C"
          letterSpacing="1"
          className="font-display"
        >
          {p.month}
        </text>
      ))}

      <circle cx={last.x} cy={last.y} r="7.5" fill="#157C7C" />
      <circle cx={last.x} cy={last.y} r="3" fill="#fff" />

      <g transform={`translate(${tipX}, ${last.y - 50})`}>
        <rect width="150" height="34" rx="10" fill="#157C7C" />
        <text x="75" y="22" textAnchor="middle" fontSize="14" fill="#fff" fontWeight="600" className="font-display">
          Score: {last.score}
        </text>
      </g>
    </svg>
  );
}
