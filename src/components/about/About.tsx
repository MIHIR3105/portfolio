import { aboutCopy } from '../../data/profile';
import { Reveal } from '../ui/Reveal';
import { JourneyGlobe } from './JourneyGlobe';
import { ExperienceCounter } from './ExperienceCounter';
import './about.css';

/**
 * About: two short chapters ("My story", "As a software engineer") on the left; on the right one card holding
 * the animated globe and a live counter of professional experience. Copy lives in `aboutCopy` (src/data/profile.ts).
 */
export function About() {
  const [a, b, c] = aboutCopy.heading;
  return (
    <section id="about" className="about section--tint" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal className="eyebrow">01 — About</Reveal>
        <Reveal as="h2" className="about__title" id="about-title">
          {a} <em>{b}</em>
          <br />
          {c}
        </Reveal>

        <div className="about__grid">
          <div className="about__copy">
            {aboutCopy.chapters.map((ch, ci) => (
              <div className="about__chapter" key={ch.label}>
                <Reveal as="h3" className="about__label mono" delay={ci * 60}>
                  {ch.label}
                </Reveal>
                {ch.paragraphs.map((p, i) => (
                  <Reveal as="p" key={i} delay={i * 90} className="about__p">
                    {p}
                  </Reveal>
                ))}
              </div>
            ))}
          </div>

          <Reveal className="about__side" delay={140}>
            <div className="orbit-card">
              <JourneyGlobe />
              <ExperienceCounter />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
