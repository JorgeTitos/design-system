import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import { Field } from '../Field/Field';
import c from '../Field/control.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: ReactNode;
  error?: ReactNode;
  hint?: ReactNode;
  size?: 'S' | 'M';
  iconLeft?: IconName;
  iconRight?: IconName;
}

/**
 * Campo de texto. Figma: Input/Dropdown (Type=Input · State Default/Active/Filled/Disabled/Error · Size M/S · Label).
 * Con type="password" añade el botón de mostrar/ocultar.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, hint, size = 'M', iconLeft, iconRight, disabled, type = 'text', id, className, ...rest }, ref,
) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  return (
    <Field id={fieldId} label={label} error={error} hint={hint}>
      <div className={cx(c.control, size === 'S' && c.S, error && c.invalid, disabled && c.disabled, className)}>
        {iconLeft && <span className={c.icon}><Icon name={iconLeft} size={20} /></span>}
        <input
          ref={ref} id={fieldId} className={c.native} disabled={disabled}
          type={isPassword && show ? 'text' : type}
          aria-invalid={!!error || undefined}
          aria-describedby={error || hint ? `${fieldId}-msg` : undefined}
          {...rest}
        />
        {isPassword ? (
          <button type="button" className={c.iconButton} onClick={() => setShow((v) => !v)} aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'} disabled={disabled}>
            <Icon name={show ? 'eye' : 'eye-closed'} size={20} />
          </button>
        ) : iconRight && <span className={c.icon}><Icon name={iconRight} size={20} /></span>}
      </div>
    </Field>
  );
});
