import { useRef, useState, type ReactNode } from 'react';
import { Input } from '../Input/Input';
import { Calendar } from '../Calendar/Calendar';
import { useClickOutside } from '../../hooks/useClickOutside';
import s from './DatePicker.module.css';

export interface DatePickerProps {
  label?: ReactNode;
  error?: ReactNode;
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  locale?: string;
  placeholder?: string;
  disabled?: boolean;
}

/** Campo de fecha con calendario desplegable. Figma: página Date picker (Input + Calendar). */
export function DatePicker({ label, error, value, defaultValue = null, onChange, locale = 'es-ES', placeholder = 'dd/mm/aaaa', disabled }: DatePickerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const date = value ?? inner;
  useClickOutside(ref, () => setOpen(false), open);
  return (
    <div ref={ref} className={s.wrap}>
      <Input label={label} error={error} readOnly disabled={disabled} placeholder={placeholder} iconRight="calendar"
        value={date ? date.toLocaleDateString(locale) : ''} onClick={() => setOpen(true)} onKeyDown={(e) => e.key === 'Enter' && setOpen(true)} />
      {open && (
        <div className={s.popover}>
          <Calendar value={date} locale={locale} onChange={(d) => { setInner(d as Date); onChange?.(d as Date); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}
