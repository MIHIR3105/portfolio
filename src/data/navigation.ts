import type { SectionId } from '../types';

/** Primary navigation. Order here is the order in the header, the mobile sheet and the page. */
export interface NavItem {
  id: Exclude<SectionId, 'top'>;
  label: string;
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'work', label: 'Projects' },
  { id: 'toolbox', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const sectionIds = ['top', ...navItems.map((n) => n.id)] as const;
