import type { SVGProps } from 'react';
import { iconData, type IconName } from './iconData';

export type { IconName };
export const iconNames = Object.keys(iconData) as IconName[];

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Nombre del icono (ver la historia "Foundations/Icons") */
  name: IconName;
  /** Tamaño en píxeles. Por defecto 24 */
  size?: number;
  /** Texto alternativo. Si no se pasa, el icono es decorativo y se oculta a lectores de pantalla */
  label?: string;
}

/** Icono SVG del sistema. Hereda el color del texto (currentColor). */
export function Icon({ name, size = 24, label, style, ...rest }: IconProps) {
  const { viewBox, body } = iconData[name];
  const [, , w, h] = viewBox.split(' ').map(Number);
  const ratio = w / h;
  return (
    <svg
      viewBox={viewBox}
      width={ratio >= 1 ? size : size * ratio}
      height={ratio >= 1 ? size / ratio : size}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      style={{ flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: body }}
      {...rest}
    />
  );
}
