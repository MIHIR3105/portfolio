import { createElement, useRef, type CSSProperties, type ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import { cx } from '../../lib/cx';

type Tag = 'div' | 'section' | 'article' | 'li' | 'p' | 'h2' | 'h3' | 'ul' | 'dl' | 'blockquote' | 'span';

interface Props {
  as?: Tag;
  delay?: number;
  className?: string;
  children?: ReactNode;
  id?: string;
}

/** Fades and lifts content in once, the first time it scrolls into view. Visible by default without JS. */
export function Reveal({ as = 'div', delay = 0, className, children, id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref);
  return createElement(
    as,
    { ref, id, className: cx('reveal', seen && 'is-in', className), style: { '--reveal-delay': `${delay}ms` } as CSSProperties },
    children,
  );
}
