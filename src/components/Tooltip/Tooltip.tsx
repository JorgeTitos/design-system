import { cloneElement, useId, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Tooltip.module.css';

export type TooltipPlacement = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  placement?: TooltipPlacement;
  /** Elemento que dispara el tooltip (debe aceptar foco: botón, enlace…) */
  children: ReactElement;
}

/** Texto de ayuda breve al pasar el ratón o enfocar. Figma: Tooltip (8 posiciones). */
export function Tooltip({ content, placement = 'top', children }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true); const hide = () => setOpen(false);
  return (
    <span className={s.wrap} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} onKeyDown={(e) => e.key === 'Escape' && hide()}>
      {cloneElement(children, { 'aria-describedby': open ? id : undefined })}
      <span id={id} role="tooltip" className={cx(s.tip, s[placement.replace('-', '_')], open && s.open)}>{content}</span>
    </span>
  );
}
