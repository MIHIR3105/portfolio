/** Joins class names, skipping falsy values: `cx('a', isOn && 'b')`. */
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ');
