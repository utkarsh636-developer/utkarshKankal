/* ═══════════════════════════════════════════════════════════════════════
   CONTINUOUS PROCEDURAL CARTOGRAPHY
   Non-repeating, hydration-safe seeded procedural topographic contour maps
   with organic meanders, pinched ridges, irregular terrain lobes, and
   hand-surveyed curved trails spanning Chapters II through V.
═══════════════════════════════════════════════════════════════════════ */

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Insert organic perpendicular midpoints so no curve segment runs straight */
function addOrganicMeander(
  points: [number, number][],
  rand: () => number,
  amp: number
): [number, number][] {
  if (points.length < 2) return points;
  const out: [number, number][] = [points[0]];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const t = 0.38 + rand() * 0.24;
    const offset = (rand() - 0.5) * 2 * amp;
    out.push([x1 + dx * t + nx * offset, y1 + dy * t + ny * offset]);
    out.push(points[i + 1]);
  }
  return out;
}

/** Smooth closed Catmull-Rom -> cubic Bezier SVG path for irregular terrain rings */
function closedOrganicLoop(points: [number, number][]): string {
  const n = points.length;
  if (n < 3) return "";
  let d = `M ${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n];
    const p1 = points[i];
    const p2 = points[(i + 1) % n];
    const p3 = points[(i + 2) % n];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return `${d} Z`;
}

/** Smooth open Catmull-Rom -> cubic Bezier SVG path */
function openSpline(points: [number, number][]): string {
  const n = points.length;
  if (n < 2) return "";
  let d = `M ${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(n - 1, i + 2)];

    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

    d += ` C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

interface ContourPath {
  d: string;
  strokeWidth: number;
  opacity: number;
  dashed?: string;
}

interface SurveyMark {
  x: number;
  y: number;
  r: number;
}

function generateCartography(seed: number): {
  paths: ContourPath[];
  marks: SurveyMark[];
} {
  const rand = createRng(seed);
  const paths: ContourPath[] = [];
  const marks: SurveyMark[] = [];

  const W = 1440;
  const H = 4800;

  // 1. Sparse, well-spaced elevation mounds along alternating edges
  const hillAnchors: Array<{ cx: number; cy: number; rx: number; ry: number; rings: number }> = [
    { cx: 1330, cy: 320, rx: 230, ry: 195, rings: 3 },
    { cx: 80, cy: 1650, rx: 215, ry: 255, rings: 3 },
    { cx: 1335, cy: 3050, rx: 235, ry: 245, rings: 3 },
    { cx: 85, cy: 4320, rx: 225, ry: 265, rings: 3 },
  ];

  for (const hill of hillAnchors) {
    const numVerts = 14;
    const baseRotation = rand() * Math.PI * 2;
    const phaseA = rand() * Math.PI * 2;
    const phaseB = rand() * Math.PI * 2;
    const phaseC = rand() * Math.PI * 2;
    const ampA = 0.16 + rand() * 0.16;
    const ampB = 0.1 + rand() * 0.12;
    const ampC = 0.06 + rand() * 0.07;

    const driftX = (rand() - 0.5) * 64;
    const driftY = (rand() - 0.5) * 64;

    for (let r = 0; r < hill.rings; r++) {
      const t = 1 - r / (hill.rings + 0.35);
      const pts: [number, number][] = [];
      for (let v = 0; v < numVerts; v++) {
        const theta = baseRotation + (v / numVerts) * Math.PI * 2;
        const mod =
          1 +
          ampA * Math.sin(2 * theta + phaseA + r * 0.18) +
          ampB * Math.cos(3 * theta + phaseB - r * 0.12) +
          ampC * Math.sin(5 * theta + phaseC) +
          (rand() - 0.5) * 0.08;

        const px = hill.cx + driftX * (1 - t) + Math.cos(theta) * hill.rx * t * mod;
        const py = hill.cy + driftY * (1 - t) + Math.sin(theta) * hill.ry * t * mod;
        pts.push([px, py]);
      }

      paths.push({
        d: closedOrganicLoop(pts),
        strokeWidth: r === 0 || r === 3 ? 0.95 : 0.6,
        opacity: 0.9 - r * 0.11,
      });
    }
  }

  // 2. Minimal twin-strand meandering lines along left and right edges
  const ribbonAnchors = [
    { startX: 135, strands: 2, driftRange: 190 },
    { startX: 1305, strands: 2, driftRange: 190 },
  ];

  for (const rb of ribbonAnchors) {
    const baseWaypoints: [number, number][] = [];
    const steps = 26;
    let curX = rb.startX;

    for (let s = 0; s <= steps; s++) {
      const y = -50 + (s / steps) * (H + 100) + (rand() - 0.5) * 55;
      curX += (rand() - 0.5) * rb.driftRange;
      curX = Math.max(30, Math.min(W - 30, curX));
      baseWaypoints.push([curX, y]);
    }

    for (let k = 0; k < rb.strands; k++) {
      const phase = rand() * Math.PI * 2;
      const pts: [number, number][] = baseWaypoints.map(([x, y], idx) => {
        const pinch = 0.45 + 0.85 * Math.abs(Math.sin(idx * 0.55 + phase));
        const spread = (22 + rand() * 16) * pinch;
        const offsetX =
          (k - (rb.strands - 1) / 2) * spread + Math.sin(idx * 1.15 + k * 0.8) * 26;
        const offsetY = (rand() - 0.5) * 34;
        return [x + offsetX, y + offsetY];
      });

      paths.push({
        d: openSpline(pts),
        strokeWidth: k === 0 ? 0.85 : 0.55,
        opacity: 0.7 - k * 0.1,
      });
    }
  }

  // 3. Three quiet organic cartographic trails across the full height
  for (let a = 0; a < 3; a++) {
    const yBase = 760 + a * 1550 + (rand() - 0.5) * 180;
    const leftToRight = a % 2 === 0;
    const xStart = leftToRight ? -40 : W + 40;
    const xEnd = leftToRight ? W + 40 : -40;

    const controlCount = 8;
    const rawPts: [number, number][] = [];
    let curY = yBase;
    for (let c = 0; c <= controlCount; c++) {
      const t = c / controlCount;
      const x = xStart + (xEnd - xStart) * t + (c > 0 && c < controlCount ? (rand() - 0.5) * 90 : 0);
      curY += (rand() - 0.5) * 320;
      rawPts.push([x, curY]);
    }

    const meanderPts = addOrganicMeander(rawPts, rand, 32);
    const isDashed = a === 1;

    paths.push({
      d: openSpline(meanderPts),
      strokeWidth: isDashed ? 0.55 : 0.65,
      opacity: isDashed ? 0.42 : 0.55,
      dashed: isDashed ? "3 5" : undefined,
    });

    if (a !== 1) {
      const markPt = meanderPts[Math.floor(meanderPts.length / 2)];
      marks.push({
        x: markPt[0],
        y: markPt[1],
        r: 2.5 + rand() * 1.1,
      });
    }
  }

  return { paths, marks };
}

const CARTOGRAPHY = generateCartography(20261217);

export default function ContinuousCartography() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0"
      style={{ opacity: 0.13 }}
    >
      <svg
        viewBox="0 0 1440 4800"
        preserveAspectRatio="none"
        fill="none"
        className="w-full h-full"
      >
        {CARTOGRAPHY.paths.map((item, idx) => (
          <path
            key={idx}
            d={item.d}
            stroke="#C6A16A"
            strokeWidth={item.strokeWidth}
            strokeOpacity={item.opacity}
            strokeDasharray={item.dashed}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      {CARTOGRAPHY.marks.map((m, idx) => (
        <svg
          key={`mark-${idx}`}
          viewBox="0 0 20 20"
          fill="none"
          className="absolute w-3.5 h-3.5 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${(m.x / 1440) * 100}%`,
            top: `${(m.y / 4800) * 100}%`,
            opacity: 0.7,
          }}
        >
          <circle cx="10" cy="10" r={m.r} stroke="#C6A16A" strokeWidth="0.9" />
          <line x1="2" y1="10" x2="18" y2="10" stroke="#C6A16A" strokeWidth="0.65" />
          <line x1="10" y1="2" x2="10" y2="18" stroke="#C6A16A" strokeWidth="0.65" />
        </svg>
      ))}
    </div>
  );
}

