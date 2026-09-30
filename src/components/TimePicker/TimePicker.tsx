import { useRef, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Input } from '../Input/Input';
import { useClickOutside } from '../../hooks/useClickOutside';
import s from './TimePicker.module.css';

export interface Time { h: number; m: number; s?: number }

export interface TimeColumnsProps {
  value: Time;
  onChange: (t: Time) => void;
  /** Muestra la columna de segundos (Figma: Second=Yes) */
  seconds?: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

function Column({ label, max, value, onPick }: { label: string; max: number; value: number; onPick: (n: number) => void }) {
  return (
    <div className={s.col}>
      <span className={s.head}>{label}</span>
      <ul className={s.list} role="listbox" aria-label={label}>
        {Array.from({ length: max }, (_, i) => (
          <li key={i} role="option" aria-selected={i === value} tabIndex={0} className={cx(s.item, i === value && s.selected)}
            onClick={() => onPick(i)} onKeyDown={(e) => e.key === 'Enter' && onPick(i)}
            ref={(el) => { if (el && i === value) el.scrollIntoView({ block: 'center' }); }}>
            {pad(i)}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Columnas de hora/minuto/segundo. Figma: Time picker (Data picker · Second). */
export function TimeColumns({ value, onChange, seconds }: TimeColumnsProps) {
  return (
    <div className={s.panel}>
      <Column label="Hora" max={24} value={value.h} onPick={(h) => onChange({ ...value, h })} />
      <Column label="Minuto" max={60} value={value.m} onPick={(m) => onChange({ ...value, m })} />
      {seconds && <Column label="Segundo" max={60} value={value.s ?? 0} onPick={(sec) => onChange({ ...value, s: sec })} />}
    </div>
  );
}

export interface TimePickerProps {
  label?: ReactNode;
  defaultValue?: Time;
  seconds?: boolean;
  onChange?: (t: Time) => void;
  disabled?: boolean;
}

/** Campo de hora con selector desplegable. */
export function TimePicker({ label, defaultValue, seconds, onChange, disabled }: TimePickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [t, setT] = useState<Time | null>(defaultValue ?? null);
  useClickOutside(ref, () => setOpen(false), open);
  const text = t ? `${pad(t.h)}:${pad(t.m)}${seconds ? ':' + pad(t.s ?? 0) : ''}` : '';
  return (
    <div ref={ref} className={s.wrap}>
      <Input label={label} readOnly disabled={disabled} placeholder={seconds ? 'hh:mm:ss' : 'hh:mm'} iconRight="time" value={text} onClick={() => setOpen(true)} />
      {open && <div className={s.popover}><TimeColumns seconds={seconds} value={t ?? { h: 0, m: 0, s: 0 }} onChange={(v) => { setT(v); onChange?.(v); }} /></div>}
    </div>
  );
}
