/**
 * Optional brand illustration. Drop `fox.svg` into src/assets/brand/ and it appears; otherwise this renders nothing.
 */
const found = import.meta.glob('../../assets/brand/fox.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const src = Object.values(found)[0];

export function FoxMark({ size = 48, className }: { size?: number; className?: string }) {
  if (!src) return null;
  return <img className={className} src={src} width={size} height={size} alt="" loading="lazy" decoding="async" />;
}

export const hasFox = Boolean(src);
