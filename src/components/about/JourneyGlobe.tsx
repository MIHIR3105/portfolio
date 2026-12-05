import { useRef } from 'react';
import { aboutCopy } from '../../data/profile';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/useViewport';
import { cx } from '../../lib/cx';

/**
 * A wireframe globe with the one trip that shaped the story: India to Canada. The arc draws itself
 * when it scrolls into view and a small light travels along it. Hand-built SVG, no map data.
 */
const IN = { x: 340, y: 354 };
const CA = { x: 160, y: 142 };
const ARC = `M${IN.x} ${IN.y} Q 500 44 ${CA.x} ${CA.y}`;

/** Where each end of the route sits, and how its label is placed. */
const PLACES = [
  { point: IN, code: aboutCopy.route[0], name: 'India', years: '2019 – 2023', side: 'left' },
  { point: CA, code: aboutCopy.route[1], name: 'Canada', years: '2024 – now', side: 'below' },
] as const;

/** Four small sparkles around the globe. */
const SPARKLES: Array<[number, number]> = [[58, 96], [446, 70], [468, 292], [74, 420]];

export function JourneyGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { threshold: 0.3 });
  const reduced = usePrefersReducedMotion();
  const centre = 250;
  const r = 214;
  return (
    <figure className={cx('globe', seen && 'is-in')} ref={ref}>
      <svg viewBox="0 0 500 500" role="img" aria-label="A globe with a route from India, where the story starts in 2019, to Canada, where it continues from 2024.">
        <defs>
          <radialGradient id="globe-fill" cx="38%" cy="32%" r="80%">
            <stop offset="0" stopColor="var(--bg)" />
            <stop offset="1" stopColor="var(--panel)" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx={centre} cy={centre} r={r} />
          </clipPath>
        </defs>

        {SPARKLES.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} className="globe__sparkle" />
        ))}

        {/* Orbit ring: the far half is drawn behind the globe, the near half in front of it. */}
        <g transform={`rotate(-22 ${centre} ${centre})`} className="globe__orbit">
          <path d={`M4 ${centre} A246 66 0 0 1 496 ${centre}`} />
        </g>
        <circle cx={centre} cy={centre} r={r} fill="url(#globe-fill)" className="globe__disc" />
        <g clipPath="url(#globe-clip)" className="globe__grid">
          {[0.34, 0.68].map((k, i) => (
            <ellipse key={k} cx={centre} cy={centre} rx={r * k} ry={r} className={`globe__meridian globe__meridian--${i}`} />
          ))}
          <line x1={centre} y1={centre - r} x2={centre} y2={centre + r} />
          {[-0.5, 0, 0.5].map((k) => {
            const rx = Math.sqrt(1 - k * k) * r;
            return <ellipse key={k} cx={centre} cy={centre + k * r} rx={rx} ry={rx * 0.13} />;
          })}
        </g>
        <circle cx={centre} cy={centre} r={r} fill="none" className="globe__rim" />
        <g transform={`rotate(-22 ${centre} ${centre})`} className="globe__orbit globe__orbit--near">
          <path d={`M4 ${centre} A246 66 0 0 0 496 ${centre}`} />
        </g>

        <path d={ARC} className="globe__route-base" />
        <path d={ARC} pathLength={1} className="globe__route" />
        {!reduced && seen && (
          <circle r="5.5" className="globe__traveller">
            <animateMotion dur="5.5s" repeatCount="indefinite" begin="1.6s" path={ARC} keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" />
          </circle>
        )}

        {PLACES.map(({ point, code, name, years, side }) => (
          <g key={code} className="globe__node" transform={`translate(${point.x} ${point.y})`}>
            <circle r="24" className="globe__pulse" />
            <circle r="18" className="globe__dot" />
            <text y="4" textAnchor="middle" className="globe__code">
              {code}
            </text>
            <text x={side === 'left' ? -32 : 0} y={side === 'left' ? -2 : 48} textAnchor={side === 'left' ? 'end' : 'middle'} className="globe__place">
              {name}
            </text>
            <text x={side === 'left' ? -32 : 0} y={side === 'left' ? 15 : 65} textAnchor={side === 'left' ? 'end' : 'middle'} className="globe__years">
              {years}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
