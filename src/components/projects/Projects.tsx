import { useRef, useState, type KeyboardEvent } from 'react';
import { projects } from '../../data/projects';
import { Reveal } from '../ui/Reveal';
import { ProjectPanel } from './ProjectPanel';
import { cx } from '../../lib/cx';
import './projects.css';

const tabId = (projectId: string) => `project-tab-${projectId}`;
const panelId = (projectId: string) => `project-panel-${projectId}`;

/**
 * Project explorer. A tab row picks the project; the selected one fades in below.
 * All panels share one grid cell, so the section keeps the height of the tallest project and the
 * page never jumps when you switch. Arrow keys, Home and End move between tabs.
 */
export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, { focus = false } = {}) => {
    const next = (index + projects.length) % projects.length;
    setActiveIndex(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: projects.length - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key], { focus: true });
  };

  return (
    <section id="work" className="projects section--tint" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <Reveal className="eyebrow">03 — Projects</Reveal>
          <Reveal as="h2" id="work-title">
            Selected <em>work.</em>
          </Reveal>
        </div>

        <Reveal>
          <div className="project-tabs" role="tablist" aria-label="Projects" onKeyDown={handleTabKeys}>
            {projects.map((project, index) => (
              <button
                key={project.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={tabId(project.id)}
                role="tab"
                type="button"
                aria-selected={index === activeIndex}
                aria-controls={panelId(project.id)}
                tabIndex={index === activeIndex ? 0 : -1}
                className={cx('project-tab', index === activeIndex && 'is-active')}
                onClick={() => select(index)}
              >
                <span className="project-tab__index mono">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-tab__label">{project.shortName}</span>
              </button>
            ))}
          </div>

          <div className="project-stack">
            {projects.map((project, index) => (
              <ProjectPanel
                key={project.id}
                project={project}
                index={index}
                isActive={index === activeIndex}
                tabId={tabId(project.id)}
                panelId={panelId(project.id)}
                nextHeadline={projects[(index + 1) % projects.length].headline}
                onNext={() => select(index + 1)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
