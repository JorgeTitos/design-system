import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import s from './Notification.module.css';

export type NotificationType = 'error' | 'warning' | 'success' | 'info';

export interface NotificationAction { label: string; onClick: () => void }

export interface NotificationProps {
  type?: NotificationType;
  /**
   * toast: una línea con fondo suave · snackbar: título + texto (+ acciones) · banner: barra de color sólido.
   * Figma: Toast / Snackbar / Snackbar with button / Informer / Bunner
   */
  variant?: 'toast' | 'snackbar' | 'banner';
  title?: ReactNode;
  children: ReactNode;
  actions?: NotificationAction[];
  onClose?: () => void;
}

const icons: Record<NotificationType, IconName> = { error: 'error', warning: 'warning', success: 'success', info: 'info' };

/** Mensaje de feedback del sistema. Figma: Notification (5 tipos × Error/Warning/Success/Inform). */
export function Notification({ type = 'info', variant = 'toast', title, children, actions, onClose }: NotificationProps) {
  return (
    <div className={cx(s.note, s[variant], s[type])} role={type === 'error' ? 'alert' : 'status'}>
      <span className={s.icon}><Icon name={icons[type]} size={16} /></span>
      <div className={s.body}>
        {variant === 'snackbar' && title && <strong className={s.title}>{title}</strong>}
        <span className={s.text}>{children}</span>
        {actions && actions.length > 0 && (
          <div className={s.actions}>{actions.map((a) => <button key={a.label} type="button" className={s.action} onClick={a.onClick}>{a.label}</button>)}</div>
        )}
      </div>
      {onClose && <button type="button" className={s.close} onClick={onClose} aria-label="Cerrar"><Icon name="close" size={16} /></button>}
    </div>
  );
}
