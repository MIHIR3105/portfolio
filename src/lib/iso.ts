/**
 * A tiny isometric drawing kit. Every career illustration is composed from the same primitives
 * (box, sphere, plane) and the same tonal palette, so the set reads as one commissioned collection.
 * It outputs plain SVG markup, so the same code renders inline in React and exports to standalone .svg files.
 *
 * Colours are CSS custom properties with hard-coded fallbacks:  fill:var(--il-violet-l, #B5A2D5)
 * Theme them from CSS, or open the exported files directly and the fallbacks apply.
 */
export const UNIT = 26; // px per grid unit
const C = Math.cos(Math.PI / 6);
const S = 0.5;
const r = (n: number) => Math.round(n * 100) / 100;

export type ToneName = 'lilac' | 'violet' | 'plum' | 'panel' | 'ink';
type Face = 't' | 'l' | 'r'; // top, left (+y face), right (+x face)

const TONES: Record<ToneName, Record<Face, string>> = {
  lilac: { t: '#EEE7F8', l: '#D6C9EC', r: '#B8A6D8' },
  violet: { t: '#D9CEEF', l: '#B5A2D5', r: '#957FC0' },
  plum: { t: '#A183D1', l: '#7251A3', r: '#563B80' },
  panel: { t: '#F4F1F9', l: '#E5DEF0', r: '#D2C8E3' },
  ink: { t: '#5E566B', l: '#3B3446', r: '#27232D' },
};

export const toneFill = (tone: ToneName, face: Face) => `fill:var(--il-${tone}-${face},${TONES[tone][face]})`;

/** Named accent colours with fallbacks. */
export const COLORS = {
  cream: ['--il-cream', '#FFF7EA'],
  glow: ['--il-glow', '#FFFFFF'],
  void: ['--il-void', '#2E2540'],
  line: ['--il-line', '#FFFFFF'],
  plum: ['--il-accent', '#7251A3'],
  violet: ['--il-soft', '#B5A2D5'],
} as const;
export const col = (k: keyof typeof COLORS) => `var(${COLORS[k][0]},${COLORS[k][1]})`;

export type P3 = [number, number, number];

export class Iso {
  private body: string[] = [];
  private defs: string[] = [];
  private n = 0;
  private b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };

  constructor(
    readonly id: string,
    private ox: number,
    private oy: number,
  ) {}

  /** 3D grid point -> screen point. x runs right-down, y runs left-down, z is up. */
  pt(x: number, y: number, z: number): [number, number] {
    const px = this.ox + (x - y) * C * UNIT;
    const py = this.oy + (x + y) * S * UNIT - z * UNIT;
    const b = this.b;
    b.x0 = Math.min(b.x0, px);
    b.x1 = Math.max(b.x1, px);
    b.y0 = Math.min(b.y0, py);
    b.y1 = Math.max(b.y1, py);
    return [px, py];
  }
  private list(points: P3[]) {
    return points.map((p) => this.pt(...p).map(r).join(',')).join(' ');
  }

  def(markup: string) {
    this.defs.push(markup);
  }
  /** Add a drawing step. Animated steps get an ordered entrance (see .il-pc in CSS). */
  add(markup: string, animate = true) {
    this.body.push(animate ? `<g class="il-pc" style="--i:${this.n++}">${markup}</g>` : markup);
  }

  poly(points: P3[], style: string, extra = '') {
    return `<polygon points="${this.list(points)}" style="${style}" ${extra}/>`;
  }

  box(x: number, y: number, z: number, w: number, d: number, h: number, tone: ToneName) {
    const top = this.poly(
      [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]],
      toneFill(tone, 't'),
    );
    const left = this.poly(
      [[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]],
      toneFill(tone, 'l'),
    );
    const right = this.poly(
      [[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]],
      toneFill(tone, 'r'),
    );
    return left + right + top;
  }

  /** Soft ground shadow under an object centred at grid (x, y). */
  shadow(x: number, y: number, z: number, rx: number, opacity = 0.14) {
    const [cx, cy] = this.pt(x, y, z);
    return `<ellipse cx="${r(cx)}" cy="${r(cy)}" rx="${r(rx * UNIT)}" ry="${r(rx * UNIT * 0.36)}" style="fill:var(--il-shadow,#27232D)" opacity="${opacity}"/>`;
  }

  sphere(x: number, y: number, z: number, rad: number, tone: ToneName = 'violet') {
    const [cx, cy] = this.pt(x, y, z);
    const gid = `${this.id}-sp-${tone}`;
    if (!this.defs.some((d) => d.includes(`id="${gid}"`))) {
      this.def(
        `<radialGradient id="${gid}" cx="35%" cy="30%" r="75%"><stop offset="0" style="stop-color:var(--il-${tone}-t,${TONES[tone].t})"/><stop offset=".55" style="stop-color:var(--il-${tone}-l,${TONES[tone].l})"/><stop offset="1" style="stop-color:var(--il-${tone}-r,${TONES[tone].r})"/></radialGradient>`,
      );
    }
    return `<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(rad * UNIT)}" fill="url(#${gid})"/>`;
  }

  line(a: P3, b: P3, style: string, width = 1.5, dash = '') {
    const [x1, y1] = this.pt(...a);
    const [x2, y2] = this.pt(...b);
    return `<line x1="${r(x1)}" y1="${r(y1)}" x2="${r(x2)}" y2="${r(y2)}" style="${style}" stroke-width="${width}" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  }

  /** 2D drawing space on the +x face (u runs right, v runs up), origin at (x, yMax, z0). */
  planeX(x: number, yMax: number, z0: number, content: string) {
    const [e, f] = this.pt(x, yMax, z0);
    return `<g transform="matrix(${r(C * UNIT)} ${r(-S * UNIT)} 0 ${-UNIT} ${r(e)} ${r(f)})">${content}</g>`;
  }
  /** 2D drawing space on the +y face (u runs right, v runs up), origin at (x0, y, z0). */
  planeY(y: number, x0: number, z0: number, content: string) {
    const [e, f] = this.pt(x0, y, z0);
    return `<g transform="matrix(${r(C * UNIT)} ${r(S * UNIT)} 0 ${-UNIT} ${r(e)} ${r(f)})">${content}</g>`;
  }
  /** 2D drawing space on a horizontal plane (u along x, v along y), origin at (x0, y0, z). */
  planeTop(z: number, x0: number, y0: number, content: string) {
    const [e, f] = this.pt(x0, y0, z);
    return `<g transform="matrix(${r(C * UNIT)} ${r(S * UNIT)} ${r(-C * UNIT)} ${r(S * UNIT)} ${r(e)} ${r(f)})">${content}</g>`;
  }

  /** Fits the viewBox to everything drawn (plus padding) at a fixed 5:4 aspect so every scene lines up in layouts. */
  svg(label: string, pad = 28, aspect = 1.25) {
    const { x0, x1, y0, y1 } = this.b;
    let w = x1 - x0 + pad * 2;
    let h = y1 - y0 + pad * 2;
    if (w / h > aspect) h = w / aspect;
    else w = h * aspect;
    const vb = `${r((x0 + x1) / 2 - w / 2)} ${r((y0 + y1) / 2 - h / 2)} ${r(w)} ${r(h)}`;
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${label}">` +
      (this.defs.length ? `<defs>${this.defs.join('')}</defs>` : '') +
      this.body.join('') +
      `</svg>`
    );
  }
}
