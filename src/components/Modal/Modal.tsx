import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../../icons/Icon';
import s from './Modal.module.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children?: ReactNode;
  /** Ilustración opcional sobre el título (Figma: Picture=Yes) */
  illustration?: ReactNode;
  /** Uno o dos botones (Figma: 2 Button) */
  actions?: ReactNode;
}

/** Ventana modal con fondo oscurecido. Cierra con Escape, clic fuera o la X. Figma: Modal + Darkening the content. */
export function Modal({ open, onClose, title, children, illustration, actions }: ModalProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className={s.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={ref} className={s.modal} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1}>
        <button type="button" className={s.close} onClick={onClose} aria-label="Cerrar"><Icon name="close" size={16} /></button>
        {illustration && <div className={s.illustration}>{illustration}</div>}
        <h2 id={id} className={s.title}>{title}</h2>
        {children && <div className={s.text}>{children}</div>}
        {actions && <div className={s.actions}>{actions}</div>}
      </div>
    </div>,
    document.body,
  );
}
