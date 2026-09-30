import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Radio.module.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  error?: boolean;
}

/** Botón de opción única. Agrupa varios con el mismo `name`. Figma: Radiobutton / Radiobutton with text. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, error, className, disabled, ...rest }, ref) {
  return (
    <label className={cx(s.wrap, disabled && s.disabled, className)}>
      <input ref={ref} type="radio" className={cx(s.input, error && s.error)} disabled={disabled} aria-invalid={error || undefined} {...rest} />
      <span className={s.circle} aria-hidden />
      {label && <span>{label}</span>}
    </label>
  );
});
