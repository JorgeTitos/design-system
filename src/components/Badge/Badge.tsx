import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Badge.module.css';

export interface BadgeProps {
  /** Número a mostrar. Sin número = punto. Más de `max` se muestra como "999+" */
  count?: number;
  max?: number;
  type?: 'error' | 'warning' | 'success' | 'processing';
  /** Borde blanco para separarlo de lo que tiene debajo (Figma: Stroke) */
  outlined?: boolean;
  /** Elemento sobre el que se coloca (icono, avatar). Sin children = badge suelto */
  children?: ReactNode;
  'aria-label'?: string;
}

/** Indicador numérico o punto de estado. Figma: Badge + Badge notification. */
export function Badge({ count, max = 999, type = 'error', outlined, children, 'aria-label': ariaLabel }: BadgeProps) {
  const text = count === undefined ? '' : count > max ? `${max}+` : String(count);
  const badge = (
    <span className={cx(s.badge, s[type], text ? s.count : s.dot, outlined && s.outlined, children ? s.positioned : undefined)}
      aria-label={ariaLabel ?? (text ? `${text} notificaciones` : undefined)} role={text ? 'status' : undefined}>
      {text}
    </span>
  );
  return children ? <span className={s.wrap}>{children}{badge}</span> : badge;
}

export interface StatusProps { type?: BadgeProps['type']; children: ReactNode }

/** Punto de color + texto para estados. Figma: Status. */
export function Status({ type = 'error', children }: StatusProps) {
  return <span className={s.status}><Badge type={type} />{children}</span>;
}
