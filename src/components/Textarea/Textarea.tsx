import { forwardRef, useId, useState, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Field } from '../Field/Field';
import c from '../Field/control.module.css';
import s from './Textarea.module.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  /** Muestra un contador de caracteres (Figma: Textarea+Number). Requiere maxLength */
  showCount?: boolean;
}

/** Área de texto multilínea redimensionable. Figma: Input/Dropdown (Type=Textarea / Textarea+Number). */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, error, hint, showCount, maxLength, disabled, id, className, onChange, defaultValue, ...rest }, ref,
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [count, setCount] = useState(String(defaultValue ?? '').length);
  return (
    <Field id={fieldId} label={label} error={error} hint={hint}>
      <div className={cx(c.control, s.box, error && c.invalid, disabled && c.disabled, className)}>
        <textarea
          ref={ref} id={fieldId} className={cx(c.native, s.textarea)} disabled={disabled} maxLength={maxLength}
          defaultValue={defaultValue} aria-invalid={!!error || undefined}
          onChange={(e) => { setCount(e.target.value.length); onChange?.(e); }}
          {...rest}
        />
      </div>
      {showCount && maxLength && <span className={s.count}>{count}/{maxLength}</span>}
    </Field>
  );
});
