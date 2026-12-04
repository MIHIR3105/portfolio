import type { CSSProperties } from 'react';
import './odometer.css';

/**
 * Mechanical-counter digits in IBM Plex Mono.
 *  - Odometer: every digit is a reel of 0-9 that rolls to its value when `active` turns true.
 *  - Tick:     a single digit that slides when its value changes (clocks, live counters).
 * Both are decorative: pass the readable value through `label`.
 */
export function Odometer({ value, digits, active, label }: { value: number; digits: number; active: boolean; label: string }) {
  const chars = String(Math.max(0, value)).padStart(digits, '0').split('');
  return (
    <span className="odometer" role="img" aria-label={label}>
      {chars.map((c, i) => (
        <span className="odometer__cell" aria-hidden="true" key={i}>
          <span className="odometer__reel" style={{ '--digit': active ? Number(c) : 0, '--position': i } as CSSProperties}>
            {Array.from({ length: 10 }, (_, n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Tick({ char }: { char: string }) {
  return (
    <span className="odometer__cell" aria-hidden="true">
      <span className="odometer__tick" key={char}>
        {char}
      </span>
    </span>
  );
}

export function TickGroup({ text, label }: { text: string; label?: string }) {
  return (
    <span className="odometer" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {text.split('').map((c, i) => (
        <Tick key={i} char={c} />
      ))}
    </span>
  );
}
