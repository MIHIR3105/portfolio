import { Iso, col, toneFill, type P3, type ToneName } from '../../lib/iso';

/**
 * The career illustration collection. One isometric geometry, one palette, one lighting direction.
 * Each scene is a visual metaphor for a stage of the journey, not a literal event.
 */
export type SceneName = 'threshold' | 'foundations' | 'crossing' | 'portal' | 'ascent';

export const SCENE_LABELS: Record<SceneName, string> = {
  threshold: 'A staircase rising to a glowing open doorway',
  foundations: 'Interlocking blocks of different heights with one block descending into place',
  crossing: 'An arched bridge between two platforms, ending in a flag',
  portal: 'Nested arches opening onto a sunlit horizon',
  ascent: 'A terraced structure rising toward a constellation of connected nodes',
};

const stroke = (c: string) => `fill:none;stroke:${c}`;
const fill = (c: string) => `fill:${c}`;

function sparkle(s: Iso, x: number, y: number, z: number, size = 5) {
  const [cx, cy] = s.pt(x, y, z);
  const a = size;
  return `<path d="M${cx} ${cy - a}Q${cx} ${cy} ${cx + a} ${cy}Q${cx} ${cy} ${cx} ${cy + a}Q${cx} ${cy} ${cx - a} ${cy}Q${cx} ${cy} ${cx} ${cy - a}Z" style="${fill(col('violet'))}"/>`;
}

/* ---------- 1. Threshold: the beginning ---------- */
function threshold(s: Iso) {
  const doorGrad = `${s.id}-door`;
  const beamGrad = `${s.id}-beam`;
  s.def(
    `<linearGradient id="${doorGrad}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${col('violet')}"/><stop offset=".55" style="stop-color:${col('cream')}"/><stop offset="1" style="stop-color:${col('glow')}"/></linearGradient>` +
      `<linearGradient id="${beamGrad}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${col('glow')};stop-opacity:.8"/><stop offset="1" style="stop-color:${col('glow')};stop-opacity:0"/></linearGradient>`,
  );
  s.add(s.box(-0.5, -0.2, -0.5, 10.4, 6.4, 0.5, 'panel'));
  // the wall holding the door
  s.add(s.box(0, 0.4, 0, 0.9, 4.4, 6.4, 'violet'));
  // arched doorway on the wall's +x face (u runs from y=4.8 toward y=0.4)
  s.add(
    s.planeX(
      0.9,
      4.8,
      1.7,
      `<path d="M0.55 0V2.3A1.65 1.65 0 0 0 3.85 2.3V0Z" style="${toneFill('plum', 'l')}"/>` +
        `<path d="M0.9 0V2.3A1.3 1.3 0 0 0 3.5 2.3V0Z" fill="url(#${doorGrad})"/>` +
        `<path d="M1.8 0V1.5M2.2 0V1.5M2.6 0V1.5" style="${stroke(col('glow'))}" stroke-opacity=".45" stroke-width="1" vector-effect="non-scaling-stroke"/>`,
    ),
  );
  // light spilling down the stairs
  s.add(
    `<polygon points="${[[0.9, 1.4, 1.7], [0.9, 3.8, 1.7], [6.2, 4.6, 0.05], [6.2, 0.2, 0.05]].map((p) => s.pt(...(p as P3)).map((n) => Math.round(n)).join(',')).join(' ')}" fill="url(#${beamGrad})" opacity=".6"/>`,
  );
  // stairs climbing toward the door
  for (let k = 0; k < 4; k++) {
    s.add(s.box(0.9 + k * 1.25, 0.4, 0, 1.25, 4.4, 1.7 - k * 0.42, k % 2 ? 'violet' : 'lilac'));
  }
  // floating terminal panel: a recurring "code" motif
  s.add(
    s.box(5.0, 5.0, 3.6, 3.0, 0.14, 1.7, 'ink') +
      s.planeY(
        5.14,
        5.0,
        3.6,
        `<path d="M0.6 1.2L1.0 0.85L0.6 0.5" style="${stroke(col('violet'))}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>` +
          `<rect x="1.3" y="0.4" width="0.65" height="0.13" rx="0.04" style="${fill(col('cream'))}"/>` +
          `<rect x="0.6" y="1.38" width="1.8" height="0.07" rx="0.03" style="${fill(col('violet'))}" opacity=".5"/>`,
      ),
  );
  s.add(s.box(3.6, 0.2, 4.6, 0.8, 0.8, 0.8, 'plum'));
  s.add(s.box(8.0, 1.4, 2.6, 0.6, 0.6, 0.6, 'violet'));
  s.add(sparkle(s, 2.2, 0.0, 6.4, 7) + sparkle(s, 9.0, 3.2, 4.8, 5) + sparkle(s, 6.8, 0.0, 1.6, 4));
}

/* ---------- 2. Foundations: building the base ---------- */
function foundations(s: Iso) {
  const heights = [
    [1.6, 2.6, 1.2],
    [2.2, 1.2, 3.4],
    [1.0, 0, 2.0], // 0 = the open slot
  ];
  const tones: ToneName[][] = [
    ['lilac', 'violet', 'lilac'],
    ['violet', 'lilac', 'plum'],
    ['lilac', 'lilac', 'violet'],
  ];
  const cell = (i: number) => 0.45 + i * 2.5;
  const size = 2.1;
  s.add(s.box(0, 0, -0.4, 8, 8, 0.4, 'panel'));

  const order: [number, number][] = [];
  for (let sum = 0; sum <= 4; sum++) for (let i = 0; i <= 2; i++) if (sum - i >= 0 && sum - i <= 2) order.push([i, sum - i]);
  for (const [i, j] of order) {
    const h = heights[i][j];
    if (!h) continue;
    const x = cell(i);
    const y = cell(j);
    // horizontal layer lines on the visible faces hint at floors / stacked layers
    let lines = '';
    for (let k = 1; k < h / 0.8; k++) {
      lines += `<path d="M0 ${k * 0.8}H${size}" style="${stroke(col('line'))}" stroke-opacity=".28" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    }
    // lit windows on the +y face of the taller blocks
    let windows = '';
    if (h > 1.9) {
      for (let k = 0; k < 2; k++) windows += `<rect x="${0.35 + k * 0.85}" y="${h - 0.95}" width="0.5" height="0.5" rx="0.08" style="${fill(col('cream'))}" opacity=".9"/>`;
    }
    s.add(
      s.box(x, y, 0, size, size, h, tones[i][j]) +
        s.planeY(y + size, x, 0, lines + windows) +
        s.planeX(x + size, y + size, 0, lines),
    );
  }

  // antenna on the tallest block
  const tx = cell(1) + size / 2;
  const ty = cell(2) + size / 2;
  s.add(s.line([tx, ty, 3.4], [tx, ty, 4.6], fill('none') + ';stroke:' + col('plum'), 2) + s.sphere(tx, ty, 4.75, 0.28, 'plum'));

  // the open slot, and the block descending into it
  const sx = cell(2);
  const sy = cell(1);
  s.add(
    s.planeTop(
      0,
      sx,
      sy,
      `<rect x="0" y="0" width="${size}" height="${size}" rx="0.12" style="${stroke(col('plum'))}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".7" vector-effect="non-scaling-stroke"/>`,
    ),
  );
  const corners: [number, number][] = [[sx, sy], [sx + size, sy], [sx, sy + size], [sx + size, sy + size]];
  s.add(
    corners.map(([cx, cy]) => s.line([cx, cy, 0], [cx, cy, 3.8], stroke(col('plum')), 1.2, '3 5')).join('') +
      s.box(sx, sy, 3.8, size, size, 1.3, 'plum'),
  );
  s.add(sparkle(s, 0.6, 7.4, 3, 6) + sparkle(s, 7.4, 0.2, 5.2, 5));
}

/* ---------- 3. Crossing: completing a chapter ---------- */
function crossing(s: Iso) {
  const sky = `${s.id}-arch`;
  s.def(
    `<linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${col('void')}"/><stop offset="1" style="stop-color:${col('violet')}"/></linearGradient>`,
  );
  s.add(s.box(-1, -1, -0.5, 13, 6.4, 0.5, 'panel'));
  // water ripples on the lower plane
  s.add(
    s.planeTop(
      0,
      -1,
      -1,
      [1.5, 3, 4.5].map((v) => `<path d="M1 ${v}Q2 ${v - 0.25} 3 ${v}T5 ${v}M7 ${v + 0.5}Q8 ${v + 0.25} 9 ${v + 0.5}T11 ${v + 0.5}" style="${stroke(col('line'))}" stroke-opacity=".5" stroke-width="1.5" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`).join(''),
    ),
    false,
  );
  // left platform: where we started, with a small stack
  s.add(s.box(0, 0.4, 0, 2.6, 3.2, 2.0, 'lilac') + s.box(0.5, 0.9, 2, 0.9, 0.9, 0.9, 'violet'));
  // bridge body with arch opening
  s.add(s.box(2.6, 0.9, 0, 5.2, 2.2, 1.7, 'violet'));
  s.add(
    s.planeY(
      3.1,
      2.6,
      0,
      `<path d="M0.55 0V0.7A2.05 1.05 0 0 0 4.65 0.7V0Z" fill="url(#${sky})"/>`,
    ),
  );
  s.add(s.box(2.6, 0.9, 1.7, 5.2, 2.2, 0.3, 'plum'));
  // footprints along the deck
  s.add(
    s.planeTop(
      2.0,
      2.6,
      0.9,
      [0.6, 1.5, 2.4, 3.3, 4.2].map((u, i) => `<ellipse cx="${u}" cy="${1.0 + (i % 2 ? 0.28 : -0.1)}" rx="0.17" ry="0.1" style="${fill(col('cream'))}" opacity=".9"/>`).join(''),
    ),
  );
  // right platform with the flag
  s.add(s.box(7.8, 0.4, 0, 2.6, 3.2, 2.0, 'lilac'));
  s.add(s.box(9.0, 1.7, 2.0, 0.14, 0.14, 2.8, 'ink'));
  s.add(
    s.planeY(
      1.84,
      9.0,
      4.8,
      `<path d="M0.14 0L1.7 -0.4L1.2 -0.75L1.7 -1.1L0.14 -1.5Z" style="${toneFill('plum', 'l')}"/>`,
    ),
  );
  s.add(s.sphere(9.07, 1.77, 4.95, 0.16, 'plum'));
  s.add(s.box(8.2, 2.3, 2, 0.8, 0.8, 0.7, 'violet'));
  s.add(sparkle(s, 5, -0.6, 4.4, 7) + sparkle(s, 10.2, 3.8, 5.6, 5) + sparkle(s, 1.2, 3.6, 4.6, 5));
}

/* ---------- 4. Portal: a new perspective ---------- */
function portal(s: Iso) {
  const sky = `${s.id}-sky`;
  s.def(
    `<linearGradient id="${sky}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${col('violet')}"/><stop offset=".65" style="stop-color:${col('cream')}"/><stop offset="1" style="stop-color:${col('glow')}"/></linearGradient>`,
  );
  s.add(s.box(-0.8, -0.6, -0.5, 10.2, 6.6, 0.5, 'panel'));

  const x = 1.4;
  const yMax = 5.6;
  // an arch of width (u1-u0) whose crown sits at height `top`
  const arch = (u0: number, u1: number, top: number) => {
    const rad = (u1 - u0) / 2;
    return `M${u0} 0V${top - rad}A${rad} ${rad} 0 0 0 ${u1} ${top - rad}V0Z`;
  };
  // thickness: a dark silhouette sits behind the rings
  s.add(s.planeX(x - 0.7, yMax, 0, `<path d="${arch(0.2, 5.4, 6.9)}" style="${toneFill('plum', 'r')}"/>`));
  // the world beyond: sky, sun, hills
  s.add(
    s.planeX(
      x - 0.5,
      yMax,
      0,
      `<path d="${arch(1.4, 4.2, 5.4)}" fill="url(#${sky})"/>` +
        `<circle cx="2.8" cy="2.5" r="0.62" style="${fill(col('plum'))}" opacity=".9"/>` +
        `<path d="M1.4 0V1.2Q2.2 1.9 3 1.3T4.2 1.6V0Z" style="${toneFill('violet', 'l')}"/>` +
        `<path d="M1.4 0V0.55Q2.8 1.05 4.2 0.45V0Z" style="${toneFill('plum', 'l')}"/>`,
    ),
  );
  // concentric rings, outermost darkest
  const rings: { u0: number; u1: number; top: number; tone: ToneName; inner: [number, number, number] }[] = [
    { u0: 0.2, u1: 5.4, top: 6.9, tone: 'plum', inner: [0.65, 4.95, 6.45] },
    { u0: 0.65, u1: 4.95, top: 6.45, tone: 'violet', inner: [1.05, 4.55, 6.05] },
    { u0: 1.05, u1: 4.55, top: 6.05, tone: 'lilac', inner: [1.4, 4.2, 5.4] },
  ];
  for (const r of rings) {
    s.add(
      s.planeX(
        x,
        yMax,
        0,
        `<path d="${arch(r.u0, r.u1, r.top)} ${arch(...r.inner)}" fill-rule="evenodd" style="${toneFill(r.tone, 'l')}"/>`,
      ),
    );
  }
  // threshold slab and the lit path leading toward it
  s.add(s.box(x, 0.8, 0, 0.9, 4.0, 0.25, 'lilac'));
  s.add(s.planeTop(0.01, 2.4, 1.6, `<path d="M0 0.4L5.4 -0.3V3.0L0 2.4Z" style="${fill(col('cream'))}" opacity=".75"/>`));
  s.add(s.box(6.4, 1.6, 0, 1.5, 1.8, 0.3, 'lilac') + s.box(7.4, 1.8, 0.3, 1.0, 1.2, 0.2, 'panel'));
  // drifting cubes crossing the threshold
  s.add(s.shadow(3.6, 3.2, 0, 0.6, 0.12), false);
  s.add(s.box(3.4, 3.0, 1.2, 0.7, 0.7, 0.7, 'plum'));
  s.add(s.box(5.6, 4.9, 3.0, 0.5, 0.5, 0.5, 'violet'));
  s.add(s.box(2.8, 5.6, 4.6, 0.45, 0.45, 0.45, 'lilac'));
  s.add(sparkle(s, 0.2, 5.4, 6.4, 7) + sparkle(s, 7.0, 0.8, 5.0, 5) + sparkle(s, 5.0, 0.2, 7.0, 5));
}

/* ---------- 5. Ascent: what's next ---------- */
function ascent(s: Iso) {
  const halo = `${s.id}-halo`;
  s.def(
    `<radialGradient id="${halo}" cx="50%" cy="50%" r="50%"><stop offset="0" style="stop-color:${col('violet')};stop-opacity:.55"/><stop offset="1" style="stop-color:${col('violet')};stop-opacity:0"/></radialGradient>`,
  );
  s.add(`<circle cx="${s.pt(3, 3, 10)[0]}" cy="${s.pt(3, 3, 10)[1]}" r="140" fill="url(#${halo})"/>`, false);
  s.add(s.box(-0.8, -0.8, -0.4, 8.6, 8.6, 0.4, 'panel'));

  // terraced tiers
  const tiers = [
    { s: 6.6, tone: 'lilac' as ToneName },
    { s: 5.2, tone: 'violet' as ToneName },
    { s: 3.9, tone: 'lilac' as ToneName },
    { s: 2.7, tone: 'violet' as ToneName },
    { s: 1.7, tone: 'plum' as ToneName },
  ];
  const cx = 3.4;
  let z = 0;
  tiers.forEach((t, k) => {
    const o = cx - t.s / 2;
    s.add(s.box(o, o, z, t.s, t.s, 1.05, t.tone));
    // stair notch along the +y front, rendered as a lighter tread
    s.add(
      s.planeTop(z + 1.05, o, o, `<rect x="${t.s * 0.36}" y="${t.s - 0.55}" width="${t.s * 0.28}" height="0.55" style="${fill(col('cream'))}" opacity=".85"/>`),
    );
    z += 1.05;
    void k;
  });

  // floating network above the summit
  const top = z + 1.4;
  const nodes: P3[] = [
    [cx, cx, top + 2.0],
    [cx - 2.4, cx + 1.2, top + 0.9],
    [cx + 0.9, cx - 2.6, top + 1.4],
    [cx + 2.6, cx + 1.6, top + 0.7],
    [cx - 1.8, cx - 1.4, top + 3.6],
    [cx + 2.0, cx - 0.6, top + 3.4],
    [cx + 0.2, cx + 2.4, top + 3.0],
  ];
  const edges: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 4], [2, 5], [3, 6], [4, 5], [5, 6]];
  s.add(edges.map(([a, b]) => s.line(nodes[a], nodes[b], stroke(col('plum')), 1.6)).join(''));
  nodes.forEach((n, i) => s.add(s.sphere(n[0], n[1], n[2], i === 0 ? 0.52 : 0.3, i === 0 ? 'plum' : 'violet')));
  s.add(sparkle(s, 0.4, 0.2, 7.2, 8) + sparkle(s, 6.8, 5.8, 3.4, 5) + sparkle(s, 5.4, 0.8, 6.8, 5));
}

const BUILDERS: Record<SceneName, { fn: (s: Iso) => void; ox: number; oy: number }> = {
  threshold: { fn: threshold, ox: 205, oy: 190 },
  foundations: { fn: foundations, ox: 260, oy: 180 },
  crossing: { fn: crossing, ox: 190, oy: 215 },
  portal: { fn: portal, ox: 245, oy: 215 },
  ascent: { fn: ascent, ox: 255, oy: 300 },
};

const cache = new Map<SceneName, string>();
export function sceneSvg(name: SceneName): string {
  const hit = cache.get(name);
  if (hit) return hit;
  const { fn, ox, oy } = BUILDERS[name];
  const iso = new Iso(name, ox, oy);
  fn(iso);
  const svg = iso.svg(SCENE_LABELS[name]);
  cache.set(name, svg);
  return svg;
}
export const SCENES = Object.keys(BUILDERS) as SceneName[];
