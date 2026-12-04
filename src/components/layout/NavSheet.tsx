import { useEffect, type CSSProperties } from 'react';
import { navItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { Download, Close } from '../ui/icons';
import { cx } from '../../lib/cx';

interface Props {
  open: boolean;
  active: string;
  onClose: () => void;
}

/** Full-screen menu for phones and tablets. Locks scroll, closes on Escape, restores focus. */
export function NavSheet({ open, active, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div id="nav-sheet" className={cx('nav-sheet', open && 'is-open')} aria-hidden={!open} inert={!open}>
      <button className="nav-sheet__scrim" tabIndex={-1} aria-label="Close menu" onClick={onClose} />
      <nav className="nav-sheet__panel" aria-label="Sections">
        <button className="icon-btn nav-sheet__close" onClick={onClose} aria-label="Close menu">
          <Close size={22} />
        </button>
        <ol className="nav-sheet__list">
          {navItems.map((n, i) => (
            <li key={n.id} style={{ '--i': i } as CSSProperties}>
              <a href={`#${n.id}`} onClick={onClose} aria-current={active === n.id ? 'true' : undefined}>
                <span className="mono">0{i + 1}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ol>
        <a className="btn btn--primary nav-sheet__resume" href={profile.resume} download onClick={onClose}>
          <Download size={18} /> Resume
        </a>
      </nav>
    </div>
  );
}
