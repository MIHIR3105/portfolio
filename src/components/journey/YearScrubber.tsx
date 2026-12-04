import type { Milestone } from '../../types';

/** Phone-only sticky year strip: tap a year to jump, the active one follows your scroll. */
export function YearScrubber({ items, activeId }: { items: Milestone[]; activeId: string }) {
  return (
    <nav className="scrubber" aria-label="Jump to year">
      <ul>
        {items.map((m) => (
          <li key={m.id}>
            <a href={`#milestone-${m.id}`} aria-current={activeId === m.id ? 'true' : undefined}>
              {m.year}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
