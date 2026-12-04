import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { aboutCopy, profile } from '../../data/profile';
import { usePrefersReducedMotion, useFinePointer } from '../../hooks/useViewport';
import { HeroBackdrop } from './HeroBackdrop';
import { ArrowDown, ArrowUpRight, Download } from '../ui/icons';
import './hero.css';

/**
 * Opening screen: the animated lattice backdrop, the headline (each line rises into place) and the
 * two calls to action. Buttons pull slightly toward the cursor on devices with a fine pointer.
 */
const lines = [
  { text: 'Building', className: '' },
  { text: 'software.', className: 'is-outline' },
  { text: 'Solving', className: 'is-plum' },
  { text: 'problems.', className: '' },
];

function magnet(e: ReactPointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const b = el.getBoundingClientRect();
  el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.14}px, ${(e.clientY - b.top - b.height / 2) * 0.22}px)`;
}
const unmagnet = (e: ReactPointerEvent<HTMLElement>) => {
  e.currentTarget.style.transform = '';
};

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const fine = useFinePointer();
  const magnetProps = fine && !reduced ? { onPointerMove: magnet, onPointerLeave: unmagnet } : {};

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="hero__inner">
        <h1 id="hero-title" className="hero__title">
          {lines.map((l, i) => (
            <span key={l.text} className="hero__line" style={{ '--n': i } as CSSProperties}>
              <span className={l.className}>{l.text}</span>
            </span>
          ))}
        </h1>

        <div className="hero__intro">
          <div className="hero__cta">
            <a className="btn btn--primary" href="#work" {...magnetProps}>
              Explore my work <ArrowUpRight className="arrow" size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={profile.resume} download {...magnetProps}>
              <Download size={18} aria-hidden="true" /> Download resume
            </a>
          </div>
        </div>

        <a className="hero__cue mono" href="#about" aria-label={`Scroll to ${aboutCopy.heading[0]}`}>
          Scroll <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
