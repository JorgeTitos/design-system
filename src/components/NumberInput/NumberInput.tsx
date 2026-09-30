import { useId, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Field } from '../Field/Field';
import c from '../Field/control.module.css';
import s from './NumberInput.module.css';

export interface NumberInputProps {
  label?: ReactNode;
  error?: ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange?: (value: number) => void;
}

/** Selector numérico con botones − y +. Figma: Input/Dropdown (Type=Input Number). */
export function NumberInput({ label, error, value, defaultValue = 0, min = -Infinity, max = Infinity, step = 1, disabled, onChange }: NumberInputProps) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (v: number) => { const n = Math.min(max, Math.max(min, v)); setInner(n); onChange?.(n); };
  return (
    <Field id={id} label={label} error={error}>
      <div className={cx(c.control, s.box, error && c.invalid, disabled && c.disabled)}>
        <button type="button" className={c.iconButton} onClick={() => set(current - step)} disabled={disabled || current <= min} aria-label="Restar"><Icon name="minus" size={20} /></button>
        <input id={id} className={cx(c.native, s.input)} type="number" inputMode="numeric" value={current} disabled={disabled}
          onChange={(e) => set(Number(e.target.value))} aria-invalid={!!error || undefined} />
        <button type="button" className={c.iconButton} onClick={() => set(current + step)} disabled={disabled || current >= max} aria-label="Sumar"><Icon name="plus" size={20} /></button>
      </div>
    </Field>
  );
}
