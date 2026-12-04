import { useState } from 'react';
import type { Milestone as MilestoneData } from '../../types';
import { Illustration } from '../illustrations/Illustration';
import { Reveal } from '../ui/Reveal';
import { ChevronDown } from '../ui/icons';
import { cx } from '../../lib/cx';

interface Props {
  m: MilestoneData;
  index: number;
  /** On phones long lists start collapsed behind a disclosure, like an app detail view. */
  collapsible: boolean;
}

function Highlights({ items, collapsible, id }: { items: string[]; collapsible: boolean; id: string }) {
  const [open, setOpen] = useState(false);
  const limit = collapsible && !open ? 2 : items.length;
  return (
    <div className="milestone__highlights">
      <ul id={id}>
        {items.slice(0, limit).map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      {collapsible && items.length > 2 && (
        <button type="button" className="milestone__more mono" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          {open ? 'Show less' : `Show all ${items.length}`}
          <ChevronDown size={16} aria-hidden="true" className={cx('milestone__chev', open && 'is-open')} />
        </button>
      )}
    </div>
  );
}

export function MilestoneItem({ m, index, collapsible }: Props) {
  const current = m.dates.toLowerCase().includes('present');
  return (
    <article className="milestone" id={`milestone-${m.id}`} data-milestone data-side={index % 2 === 0 ? 'left' : 'right'}>
      <span className="milestone__node" aria-hidden="true" />

      <Reveal className="milestone__visual">
        <div className="bigtype milestone__year" aria-hidden="true">
          {m.year}
        </div>
        <Illustration name={m.scene} className="milestone__art" />
      </Reveal>

      <Reveal className="milestone__body" delay={120}>
        <p className="milestone__org mono">
          {m.org}
          {m.place ? ` · ${m.place}` : ''}
          {current && (
            <span className="milestone__now">
              <span aria-hidden="true" /> Current
            </span>
          )}
        </p>
        <h3 className="milestone__title">
          <span className="visually-hidden">{m.year}: </span>
          {m.title}
        </h3>
        <p className="milestone__role">
          <strong>{m.role}</strong>
          <span className="mono">{m.dates}</span>
        </p>
        <p className="milestone__summary">{m.summary}</p>

        {m.metrics && (
          <dl className="metrics">
            {m.metrics.map((x) => (
              <div key={x.label} className="metric">
                <dt>{x.value}</dt>
                <dd>
                  {x.label}
                  {x.note && <span className="mono"> {x.note}</span>}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {m.coursework && (
          <div className="milestone__coursework">
            <p className="mono">Relevant coursework</p>
            <ul className="tags">
              {m.coursework.map((course) => (
                <li key={course} className="tag tag--course">
                  {course}
                </li>
              ))}
            </ul>
          </div>
        )}

        {m.highlights && <Highlights items={m.highlights} collapsible={collapsible} id={`hl-${m.id}`} />}

        <ul className="tags" aria-label="Technologies">
          {m.tags.map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>
      </Reveal>
    </article>
  );
}
