import { useCallback, useState } from 'react';
import { navItems, sectionIds } from '../../data/navigation';
import { profile } from '../../data/profile';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import type { Viewport } from '../../hooks/useViewport';
import { Wordmark } from './Wordmark';
import { NavSheet } from './NavSheet';
import { Download, Menu } from '../ui/icons';

/**
 * Top bar. Desktop: inline links + resume. Tablet and phone: wordmark + menu button that opens the sheet.
 * (Phones additionally get the bottom dock, see MobileDock.)
 */
export function Header({ viewport }: { viewport: Viewport }) {
  const active = useScrollSpy(sectionIds);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const inline = viewport === 'desktop';

  return (
    <>
      <header className="site-header">
        <div className="site-header__bar">
          <Wordmark />
          {inline ? (
            <nav aria-label="Primary" className="site-nav">
              <ul>
                {navItems.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined}>
                      {n.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a className="site-nav__resume" href={profile.resume} download>
                    <Download size={15} /> Resume
                  </a>
                </li>
              </ul>
            </nav>
          ) : (
            <button
              className="icon-btn"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="nav-sheet"
              onClick={() => setOpen(true)}
            >
              <Menu size={22} />
            </button>
          )}
        </div>
      </header>
      {!inline && <NavSheet open={open} active={active} onClose={close} />}
    </>
  );
}
