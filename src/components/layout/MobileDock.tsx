import { useScrollSpy } from '../../hooks/useScrollSpy';
import { Mail, Projects, Route, User, Blocks } from '../ui/icons';
import type { ComponentType, CSSProperties } from 'react';

const items: { id: string; label: string; Icon: ComponentType<{ size?: number }> }[] = [
  { id: 'about', label: 'About', Icon: User },
  { id: 'journey', label: 'Journey', Icon: Route },
  { id: 'work', label: 'Work', Icon: Projects },
  { id: 'toolbox', label: 'Skills', Icon: Blocks },
  { id: 'contact', label: 'Contact', Icon: Mail },
];
const ids = ['top', 'about', 'journey', 'work', 'toolbox', 'contact'] as const;

/** App-style bottom navigation for phones: thumb-reachable, safe-area aware, with a sliding active pill. */
export function MobileDock() {
  const active = useScrollSpy(ids);
  const idx = items.findIndex((i) => i.id === active);
  return (
    <nav className="dock" aria-label="Quick navigation">
      <ul style={{ '--idx': Math.max(0, idx), '--count': items.length } as CSSProperties} data-active={idx >= 0}>
        <li className="dock__pill" aria-hidden="true" />
        {items.map(({ id, label, Icon }) => (
          <li key={id}>
            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
              <Icon size={22} />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
