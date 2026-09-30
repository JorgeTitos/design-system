import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import { Loader } from '../Loader/Loader';
import s from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Main: acción principal (1 por pantalla). Secondary: alternativa. Text: acción terciaria. */
  variant?: 'main' | 'secondary' | 'text';
  size?: 'S' | 'M' | 'L';
  iconLeft?: IconName;
  iconRight?: IconName;
  /** Muestra un loader y desactiva el botón */
  loading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

/** Botón del sistema. Figma: Button (Size S/M/L · Type Main/Secondary/Text · State). */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'main', size = 'M', iconLeft, iconRight, loading, fullWidth, disabled, className, children, ...rest },
  ref,
) {
  const iconSize = size === 'L' ? 20 : size === 'M' ? 18 : 16;
  return (
    <button
      ref={ref}
      className={cx(s.button, s[variant], s[size], fullWidth && s.full, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Loader size={iconSize} /> : iconLeft && <Icon name={iconLeft} size={iconSize} />}
      <span>{children}</span>
      {iconRight && !loading && <Icon name={iconRight} size={iconSize} />}
    </button>
  );
});
