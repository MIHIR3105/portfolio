import { useRef } from 'react';
import { useInView } from '../../hooks/useInView';
import { cx } from '../../lib/cx';
import { ArrowUpRight, Download } from '../ui/icons';
import { profile } from '../../data/profile';

const looking = ['Software Engineer · SDE', 'Backend & APIs', 'AI · LLM applications', 'Cloud & microservices'];

/**
 * The closing beat of the journey: not a date, but a question.
 * When it scrolls into view the "?" traces its own outline, fills with a plum gradient and then
 * floats gently. A dashed trail fades in above it, as if the path continues.
 */
export function WhatsNext() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { threshold: 0.25 });
  return (
    <div className={cx('next', seen && 'is-in')} ref={ref} id="next">
      <span className="next__line" aria-hidden="true" />
      <div className="next__inner">
        <svg className="next__mark" viewBox="0 0 110 150" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="next-mark-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--plum)" />
              <stop offset="1" stopColor="var(--plum)" stopOpacity="0.14" />
            </linearGradient>
          </defs>
          <text x="55" y="128" textAnchor="middle" className="next__glyph">
            ?
          </text>
        </svg>
        <div className="next__body">
          <p className="eyebrow next__eyebrow">The next chapter</p>
          <h3 className="next__title">
            What’s <em>next?</em>
          </h3>
          <p className="next__text">
            I’m looking for my next role in the software engineering community: teams building backend systems, AI-enabled products and cloud-native
            services, where the work above is the kind of work I’d keep doing. If that sounds like your team, I’d like to hear about it.
          </p>
          <ul className="tags next__tags" aria-label="Roles I’m looking for">
            {looking.map((t) => (
              <li className="tag" key={t}>
                {t}
              </li>
            ))}
          </ul>
          <div className="next__cta">
            <a className="btn btn--primary" href="#contact">
              Start a conversation <ArrowUpRight className="arrow" size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href={profile.resume} download>
              <Download size={18} aria-hidden="true" /> Resume
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
