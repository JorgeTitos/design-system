import type { ReactNode } from 'react';
import { Button } from '../Button/Button';
import s from './CookieBanner.module.css';

export interface CookieBannerProps {
  children?: ReactNode;
  acceptLabel?: string;
  onAccept: () => void;
  /** Ilustración opcional a la izquierda (en Figma, una galleta dibujada) */
  illustration?: ReactNode;
}

/** Aviso de cookies fijo en la parte inferior. Figma: Cookies. */
export function CookieBanner({ children, acceptLabel = 'De acuerdo', onAccept, illustration }: CookieBannerProps) {
  return (
    <div className={s.banner} role="region" aria-label="Aviso de cookies">
      {illustration && <div className={s.art}>{illustration}</div>}
      <p className={s.text}>{children ?? 'Usamos cookies para guardar datos. Al seguir navegando aceptas su uso.'}</p>
      <Button variant="secondary" size="L" onClick={onAccept}>{acceptLabel}</Button>
    </div>
  );
}
