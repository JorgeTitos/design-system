import type { ReactNode } from 'react';
import s from './Field.module.css';

export interface FieldProps {
  id: string;
  label?: ReactNode;
  /** Mensaje de error. Si existe, el campo se marca como inválido */
  error?: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
}

/** Envoltorio común de campos de formulario: etiqueta arriba, mensaje debajo. */
export function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className={s.field}>
      {label && <label id={`${id}-label`} htmlFor={id} className={s.label}>{label}</label>}
      {children}
      {error ? <span id={`${id}-msg`} className={s.error} role="alert">{error}</span>
        : hint ? <span id={`${id}-msg`} className={s.hint}>{hint}</span> : null}
    </div>
  );
}
