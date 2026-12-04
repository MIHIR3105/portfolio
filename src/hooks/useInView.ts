import { useEffect, useState, type RefObject } from 'react';

/** Becomes true the first time the element enters the viewport (or immediately if IntersectionObserver is missing). */
export function useInView(ref: RefObject<Element | null>, options: IntersectionObserverInit = { threshold: 0.12 }, once = true) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        if (once) io.disconnect();
      } else if (!once) setSeen(false);
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, once]);
  return seen;
}
