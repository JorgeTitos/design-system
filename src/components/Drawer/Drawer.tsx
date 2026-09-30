import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Drawer.module.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** Lado desde el que aparece (Figma: Type Top/Bottom/Left/Right) */
  side?: 'top' | 'bottom' | 'left' | 'right';
}

/** Panel lateral superpuesto. En Figma se llama "Sidebar"; en código "Drawer" para no confundirlo con una barra de navegación. */
export function Drawer({ open, onClose, title, children, footer, side = 'right' }: DrawerProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className={s.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <aside ref={ref} className={cx(s.drawer, s[side])} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
        <button type="button" className={s.close} onClick={onClose} aria-label="Cerrar"><Icon name="close" size={16} /></button>
        <h2 id={id} className={s.title}>{title}</h2>
        <div className={s.content}>{children}</div>
        {footer && <div className={s.footer}>{footer}</div>}
      </aside>
    </div>,
    document.body,
  );
}
