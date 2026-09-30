import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  /** Estado mixto (Figma: Undefined=Yes), p. ej. "seleccionar todo" con selección parcial */
  indeterminate?: boolean;
  error?: boolean;
}

/** Casilla de verificación. Figma: Checkbox (Selected · Disabled · Error · Undefined) y Checkbox with text. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate, error, className, disabled, ...rest }, ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current!);
  useEffect(() => { if (inner.current) inner.current.indeterminate = !!indeterminate; }, [indeterminate]);
  return (
    <label className={cx(s.wrap, disabled && s.disabled, className)}>
      <input ref={inner} type="checkbox" className={cx(s.input, error && s.error)} disabled={disabled} aria-invalid={error || undefined} {...rest} />
      <span className={s.box} aria-hidden>
        <Icon name={indeterminate ? 'minus' : 'check'} size={14} className={s.mark} />
      </span>
      {label && <span className={s.label}>{label}</span>}
    </label>
  );
});
