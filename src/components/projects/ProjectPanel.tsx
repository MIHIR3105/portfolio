import type { PointerEvent as ReactPointerEvent } from 'react';
import type { Project } from '../../types';
import { diagrams } from './diagrams';
import { useFinePointer, usePrefersReducedMotion } from '../../hooks/useViewport';
import { ArrowRight, ArrowUpRight } from '../ui/icons';
import { cx } from '../../lib/cx';

/** Maximum tilt of the diagram frame towards the cursor, in degrees. */
const TILT_DEGREES = 4;

interface Props {
  project: Project;
  /** Zero-based position in the list; shown as "01", "02", … */
  index: number;
  /** Whether this is the project currently shown. Inactive panels stay mounted (so the section keeps a stable height) but are inert. */
  isActive: boolean;
  tabId: string;
  panelId: string;
  /** Headline of the following project, shown on the "next" button. */
  nextHeadline: string;
  onNext: () => void;
}

/** One project: headline row, architecture diagram and details. Rendered inside the project explorer. */
export function ProjectPanel({ project, index, isActive, tabId, panelId, nextHeadline, onNext }: Props) {
  const Diagram = diagrams[project.diagram];
  const hasFinePointer = useFinePointer();
  const prefersReducedMotion = usePrefersReducedMotion();

  const tiltTowardsCursor = (event: ReactPointerEvent<HTMLDivElement>) => {
    const frame = event.currentTarget;
    const box = frame.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    frame.style.transform = `perspective(1000px) rotateY(${x * TILT_DEGREES}deg) rotateX(${-y * TILT_DEGREES}deg)`;
  };
  const resetTilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.transform = '';
  };
  const tiltProps = hasFinePointer && !prefersReducedMotion ? { onPointerMove: tiltTowardsCursor, onPointerLeave: resetTilt } : {};

  return (
    <article
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      className={cx('project-panel', isActive && 'is-active')}
      inert={!isActive}
    >
      <header className="project__head">
        <span className="bigtype project__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="project__titles">
          <h3 className="project__headline">{project.headline}</h3>
          <p className="project__name mono">{project.name}</p>
        </div>
      </header>

      <div className="project__stage">
        <div className="project__frame" {...tiltProps}>
          <Diagram />
        </div>
      </div>

      <div className="project__info">
        <div className="project__about">
          <p className="project__summary">{project.summary}</p>
          {project.metrics && (
            <dl className="metrics metrics--compact">
              {project.metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>
                    {metric.label}
                    {metric.note && <span className="mono"> {metric.note}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        <div className="project__detail">
          <ul className="project__points" aria-label="What it does">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          <ul className="tags" aria-label="Technology stack">
            {project.stack.map((technology) => (
              <li className="tag" key={technology}>
                {technology}
              </li>
            ))}
          </ul>
          <div className="project__links">
            <a className="link-line" href={project.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            {project.demo && (
              <a className="link-line" href={project.demo} target="_blank" rel="noopener noreferrer">
                Live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <button type="button" className="project__next mono" onClick={onNext}>
            <span>Next: {nextHeadline}</span> <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
