import { education } from '../../data/education';
import { Reveal } from '../ui/Reveal';
import { Award, BookOpen, ArrowUpRight } from '../ui/icons';

/** Decorative chain of linked blocks, a nod to the chapter's subject (blockchain-based vehicular networks). */
function ChainMotif() {
  return (
    <svg className="publication__motif" viewBox="0 0 220 120" aria-hidden="true">
      <path className="publication__link" d="M48 60h30M118 60h30M158 60h14" />
      {[10, 80, 150].map((x, i) => (
        <rect key={x} className={i === 2 ? 'publication__block publication__block--head' : 'publication__block'} x={x} y="36" width="48" height="48" rx="9" />
      ))}
      <circle className="publication__dot" cx="34" cy="60" r="4" />
      <circle className="publication__dot" cx="104" cy="60" r="4" />
      <circle className="publication__dot" cx="174" cy="60" r="4" />
    </svg>
  );
}

/**
 * Work that sits outside the degrees: a published book chapter (the highlight) and the
 * certifications, laid out as credential cards. Content comes from src/data/education.ts.
 */
export function BeyondDegrees() {
  const publication = education.find((entry) => entry.kind === 'publication');
  const certifications = education.filter((entry) => entry.kind === 'certification');

  return (
    <section className="beyond" aria-labelledby="beyond-title">
      <Reveal className="eyebrow">Beyond the classroom</Reveal>
      <Reveal as="h3" id="beyond-title" className="beyond__title">
        Proof of work, <em>outside the syllabus.</em>
      </Reveal>

      {publication && (
        <Reveal as="article" className="publication" delay={80}>
          <div className="publication__body">
            <p className="publication__label mono">
              <BookOpen size={16} aria-hidden="true" /> Published · {publication.org}
            </p>
            <h4 className="publication__title">{publication.title}</h4>
            {publication.href && (
              <a className="link-line" href={publication.href} target="_blank" rel="noopener noreferrer">
                Read the chapter <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <ChainMotif />
        </Reveal>
      )}

      <Reveal className="credentials" delay={120}>
        <p className="credentials__label mono">Certified</p>
        <ul className="credentials__grid">
          {certifications.map((certification, index) => (
            <li key={certification.title} className="credential">
              <span className="credential__index mono">{String(index + 1).padStart(2, '0')}</span>
              <span className="credential__badge">
                <Award size={20} aria-hidden="true" />
              </span>
              <span className="credential__title">{certification.title}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
