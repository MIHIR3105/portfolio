import { techLogos, type TechLogoId } from '../../data/techLogos.generated';
import { cx } from '../../lib/cx';
import type { CSSProperties } from 'react';

interface Props {
  id: TechLogoId;
  size?: number;
  className?: string;
  /** Decorative when a text label sits next to it; otherwise it announces itself. */
  decorative?: boolean;
}

/**
 * Official brand mark, drawn from the generated path data.
 * Colour is applied via CSS (see toolbox.css): muted by default, true brand colour once revealed or hovered.
 */
export function TechLogo({ id, size = 28, className, decorative = true }: Props) {
  const logo = techLogos[id];
  const style = {
    '--logo': 'color' in logo ? logo.color : 'currentColor',
    '--logo-dark': 'darkColor' in logo ? logo.darkColor : 'color' in logo ? logo.color : 'currentColor',
  } as CSSProperties;
  return (
    <svg
      className={cx('tech-logo', className)}
      style={style}
      width={size}
      height={size}
      viewBox={logo.viewBox}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : logo.label}
      focusable="false"
    >
      {logo.paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export const logoLabel = (id: TechLogoId): string => techLogos[id].label;
