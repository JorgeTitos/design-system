import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import s from './Tag.module.css';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'S' | 'M' | 'L';
  icon?: IconName;
  /** Si se pasa, muestra la X para quitar la etiqueta */
  onRemove?: () => void;
  children: ReactNode;
}

/** Etiqueta para clasificar o mostrar selecciones. Figma: Tag (S/M/L · Close · Icon). */
export function Tag({ size = 'M', icon, onRemove, className, children, ...rest }: TagProps) {
  const iconSize = size === 'L' ? 20 : 16;
  return (
    <span className={cx(s.tag, s[size], className)} {...rest}>
      {icon && <Icon name={icon} size={iconSize} className={s.icon} />}
      <span>{children}</span>
      {onRemove && (
        <button type="button" className={s.remove} onClick={onRemove} aria-label={`Quitar ${typeof children === 'string' ? children : ''}`}>
          <Icon name="close" size={iconSize} />
        </button>
      )}
    </span>
  );
}
