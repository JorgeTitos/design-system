import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import s from './IconButton.module.css';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  /** Obligatorio: describe la acción para lectores de pantalla ("Adjuntar archivo") */
  label: string;
  size?: number;
}

/** Botón solo con icono. Figma: Icon button (Add/Save/Clip/Loader). */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, size = 18, className, ...rest }, ref,
) {
  return (
    <button ref={ref} className={cx(s.iconButton, className)} aria-label={label} title={label} {...rest}>
      <Icon name={icon} size={size} />
    </button>
  );
});
