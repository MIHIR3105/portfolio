import { useState, type CSSProperties } from 'react';
import { marqueeLogos, skillGroups } from '../../data/skills';
import { useViewport } from '../../hooks/useViewport';
import { Reveal } from '../ui/Reveal';
import { TechLogo, logoLabel } from '../ui/TechLogo';
import { cx } from '../../lib/cx';
import type { Skill, SkillGroup } from '../../types';
import './toolbox.css';

function Marquee() {
  return (
    <div className="marquee" aria-label="Technologies I work with">
      {marqueeLogos.map((row, r) => (
        <div className={cx('marquee__row', r % 2 === 1 && 'marquee__row--reverse')} key={r} aria-hidden={r > 0 ? true : undefined}>
          <ul className="marquee__track">
            {[...row, ...row].map((id, i) => (
              <li key={`${id}-${i}`} title={logoLabel(id)} aria-hidden={i >= row.length ? true : undefined}>
                <TechLogo id={id} size={34} decorative={false} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function SkillList({ group }: { group: SkillGroup }) {
  const withLogo = group.items.filter((i): i is Skill & { logo: NonNullable<Skill['logo']> } => !!i.logo);
  const text = group.items.filter((i) => !i.logo);
  return (
    <>
      {withLogo.length > 0 && (
        <ul className="skill-logos">
          {withLogo.map((s, i) => (
            <li key={s.name} className="skill" style={{ '--i': i } as CSSProperties}>
              <TechLogo id={s.logo} size={26} />
              <span>{s.name}</span>
            </li>
          ))}
        </ul>
      )}
      {text.length > 0 && (
        <ul className="skill-text">
          {text.map((s) => (
            <li key={s.name}>{s.name}</li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Desktop and tablet: every category visible as an editorial row. */
function Rows() {
  return (
    <div className="skill-rows">
      {skillGroups.map((g, i) => (
        <Reveal key={g.id} className="skill-row" delay={i % 2 ? 60 : 0}>
          <div className="skill-row__head">
            <h3>{g.title}</h3>
            {g.note && <p className="skill-row__note">{g.note}</p>}
          </div>
          <div className="skill-row__body">
            <SkillList group={g} />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Phone: segmented control + one panel at a time, like an app settings screen. */
function Tabs() {
  const [active, setActive] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === active) ?? skillGroups[0];
  return (
    <div className="skill-tabs">
      <div className="skill-tabs__list" role="tablist" aria-label="Skill categories">
        {skillGroups.map((g) => (
          <button
            key={g.id}
            id={`tab-${g.id}`}
            role="tab"
            aria-selected={g.id === active}
            aria-controls="skill-panel"
            className={cx('skill-tabs__tab', g.id === active && 'is-active')}
            onClick={() => setActive(g.id)}
          >
            {g.tab ?? g.title.split(/[,&]/)[0].trim()}
          </button>
        ))}
      </div>
      <div id="skill-panel" role="tabpanel" aria-labelledby={`tab-${group.id}`} key={group.id} className="skill-tabs__panel is-in">
        <h3>{group.title}</h3>
        {group.note && <p className="skill-row__note">{group.note}</p>}
        <SkillList group={group} />
      </div>
    </div>
  );
}

export function Toolbox() {
  const viewport = useViewport();
  return (
    <section id="toolbox" className="toolbox" aria-labelledby="toolbox-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal className="eyebrow">04 — Skills</Reveal>
          <Reveal as="h2" id="toolbox-title">
            The <em>toolbox.</em>
          </Reveal>
        </div>
        <Marquee />
        {viewport === 'mobile' ? <Tabs /> : <Rows />}
      </div>
    </section>
  );
}
