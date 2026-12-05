import type { SceneName } from '../components/illustrations/scenes';
import type { TechLogoId } from '../data/techLogos.generated';
import type { YearMonth } from '../lib/time';

export type SectionId = 'top' | 'about' | 'journey' | 'work' | 'toolbox' | 'contact';

export interface Metric {
  value: string;
  label: string;
  /** Where the number comes from, e.g. "in evaluation". Never leave a metric unqualified. */
  note?: string;
  /** Short label for the phone tab; defaults to the first words of the title. */
  tab?: string;
}

export interface Milestone {
  id: string;
  year: number;
  title: string;
  org: string;
  place?: string;
  role: string;
  dates: string;
  summary: string;
  highlights?: string[];
  /** Relevant subjects, shown on study milestones. Only courses that appear on the transcript. */
  coursework?: string[];
  metrics?: Metric[];
  tags: string[];
  scene: SceneName;
}

export interface Project {
  id: string;
  /** The creative line shown as the project's title. */
  headline: string;
  /** Compact name used on the project tabs. */
  shortName: string;
  /** The real project name, shown beneath the headline. */
  name: string;
  summary: string;
  highlights: string[];
  metrics?: Metric[];
  stack: string[];
  github: string;
  demo?: string;
  diagram: 'events' | 'rag' | 'cnn' | 'chat';
}

export interface Skill {
  name: string;
  logo?: TechLogoId;
}
export interface SkillGroup {
  id: string;
  title: string;
  /** Optional one-line explanation shown under the category title. */
  note?: string;
  /** Short label used by the category tab in the Skills section (falls back to `title`). */
  tab?: string;
  items: Skill[];
}

export interface EducationEntry {
  kind: 'degree' | 'certification' | 'publication';
  title: string;
  org: string;
  place?: string;
  dates?: string;
  /** [year, month] pairs, used by the education calendar. */
  from?: YearMonth;
  to?: YearMonth;
  href?: string;
}
