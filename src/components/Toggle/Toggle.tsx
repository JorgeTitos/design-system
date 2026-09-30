import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Toggle.module.css';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
}

/** Interruptor on/off para ajustes que se aplican al instante. Figma: Toggler (Selected · Disabled · With text). */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle({ label, className, disabled, ...rest }, ref) {
  return (
    <label className={cx(s.wrap, disabled && s.disabled, className)}>
      <input ref={ref} type="checkbox" role="switch" className={s.input} disabled={disabled} {...rest} />
      <span className={s.track} aria-hidden><span className={s.thumb} /></span>
      {label && <span className={s.label}>{label}</span>}
    </label>
  );
});
