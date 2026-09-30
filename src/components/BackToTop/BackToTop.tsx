import { useEffect, useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './BackToTop.module.css';

export interface BackToTopProps {
  /** Píxeles de scroll a partir de los que aparece. Por defecto 400 */
  threshold?: number;
  /** Siempre visible (útil en documentación) */
  alwaysVisible?: boolean;
}

/** Botón flotante para volver arriba. Figma: Arrow Back to (Desktop/Mobile). */
export function BackToTop({ threshold = 400, alwaysVisible }: BackToTopProps) {
  const [visible, setVisible] = useState(!!alwaysVisible);
  useEffect(() => {
    if (alwaysVisible) return;
    const on = () => setVisible(window.scrollY > threshold);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [threshold, alwaysVisible]);
  return (
    <button type="button" className={cx(s.button, visible && s.visible, alwaysVisible && s.static)} aria-label="Volver arriba"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <Icon name="chevron-right-large" size={32} style={{ transform: 'rotate(-90deg)' }} />
    </button>
  );
}
