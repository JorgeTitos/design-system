import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import s from './Empty.module.css';

export interface EmptyProps {
  icon?: IconName;
  /** Explica qué falta y por qué (Figma: Icon+Text) */
  description?: ReactNode;
  /** Acción para salir del estado vacío, normalmente un Button (Figma: Icon+Text+Button) */
  action?: ReactNode;
}

/** Estado vacío. Figma: Empty (Icon / Icon+Text / Icon+Text+Button). */
export function Empty({ icon = 'add-box', description, action }: EmptyProps) {
  return (
    <div className={s.empty}>
      <span className={s.icon}><Icon name={icon} size={40} /></span>
      {description && <p className={s.text}>{description}</p>}
      {action}
    </div>
  );
}
