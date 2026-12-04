import { useRef } from 'react';
import { aboutCopy } from '../../data/profile';
import { useInView } from '../../hooks/useInView';
import { usePrefersReducedMotion } from '../../hooks/useViewport';
import { cx } from '../../lib/cx';

/**
 * A wireframe globe with the one trip that shaped the story: India to Canada. The arc draws itself
 * when it scrolls into view and a small light travels along it. Hand-built SVG, no map data.
 */
const IN = { x: 332, y: 336 };
const CA = { x: 168, y: 146 };
const ARC = `M${IN.x} ${IN.y} Q 508 8 ${CA.x} ${CA.y}`;

export function JourneyGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { threshold: 0.3 });
  const reduced = usePrefersReducedMotion();
  const cx0 = 250;
  const cy0 = 250;
  const r = 172;
  return (
    <figure className={cx('globe', seen && 'is-in')} ref={ref}>
      <svg viewBox="0 0 500 500" role="img" aria-label="A globe with a route from India, where the story starts in 2019, to Canada, where it continues from 2024.">
        <defs>
          <radialGradient id="globe-fill" cx="38%" cy="32%" r="80%">
            <stop offset="0" stopColor="var(--bg)" />
            <stop offset="1" stopColor="var(--panel)" />
          </radialGradient>
          <clipPath id="globe-clip">
            <circle cx={cx0} cy={cy0} r={r} />
          </clipPath>
        </defs>

        <circle cx={cx0} cy={cy0} r={r} fill="url(#globe-fill)" className="globe__disc" />
        <g clipPath="url(#globe-clip)" className="globe__grid">
          {[0.34, 0.68].map((k, i) => (
            <ellipse key={k} cx={cx0} cy={cy0} rx={r * k} ry={r} className={`globe__meridian globe__meridian--${i}`} />
          ))}
          <line x1={cx0} y1={cy0 - r} x2={cx0} y2={cy0 + r} />
          {[-0.5, 0, 0.5].map((k) => {
            const rx = Math.sqrt(1 - k * k) * r;
            return <ellipse key={k} cx={cx0} cy={cy0 + k * r} rx={rx} ry={rx * 0.13} />;
          })}
        </g>
        <circle cx={cx0} cy={cy0} r={r} fill="none" className="globe__rim" />

        <path d={ARC} className="globe__route-base" />
        <path d={ARC} pathLength={1} className="globe__route" />
        {!reduced && seen && (
          <circle r="5" className="globe__traveller">
            <animateMotion dur="5.5s" repeatCount="indefinite" begin="1.6s" path={ARC} keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" />
          </circle>
        )}

        {[
          { p: IN, code: aboutCopy.route[0] },
          { p: CA, code: aboutCopy.route[1] },
        ].map(({ p, code }) => (
          <g key={code} className="globe__node" transform={`translate(${p.x} ${p.y})`}>
            <circle r="22" className="globe__pulse" />
            <circle r="17" className="globe__dot" />
            <text y="4" textAnchor="middle" className="globe__code">
              {code}
            </text>
            <text x={code === 'IN' ? -30 : 0} y={code === 'IN' ? 4 : 46} textAnchor={code === 'IN' ? 'end' : 'middle'} className="globe__years">
              {code === 'IN' ? '2019 · 2021' : '2024 · 2026'}
            </text>
          </g>
        ))}
      </svg>

    </figure>
  );
}
