import { useMemo, useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Calendar.module.css';

export type DateRange = [Date | null, Date | null];

export interface CalendarProps {
  /** single: una fecha · range: fecha inicio y fin */
  mode?: 'single' | 'range';
  value?: Date | DateRange | null;
  onChange?: (value: Date | DateRange) => void;
  locale?: string;
  /** Mes que se muestra al abrir */
  defaultMonth?: Date;
}

const sameDay = (a?: Date | null, b?: Date | null) => !!a && !!b && a.toDateString() === b.toDateString();
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Calendario con vista de días, meses y años. Figma: Calendar (Day/Month/Year · Selected · Range · Double). */
export function Calendar({ mode = 'single', value = null, onChange, locale = 'es-ES', defaultMonth }: CalendarProps) {
  const initial = defaultMonth ?? (value instanceof Date ? value : Array.isArray(value) && value[0] ? value[0] : new Date());
  const [cursor, setCursor] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const [view, setView] = useState<'day' | 'month' | 'year'>('day');
  const [hover, setHover] = useState<Date | null>(null);
  const y = cursor.getFullYear(), m = cursor.getMonth();

  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(new Date(2024, 0, 1 + i)).slice(0, 2)), [locale]);
  const monthNames = useMemo(() => Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2024, i, 1))), [locale]);

  const days = useMemo(() => {
    const first = (new Date(y, m, 1).getDay() + 6) % 7; // lunes = 0
    return Array.from({ length: 42 }, (_, i) => new Date(y, m, i - first + 1));
  }, [y, m]);

  const range: DateRange = Array.isArray(value) ? value : [null, null];
  const selectDay = (d: Date) => {
    if (mode === 'single') return onChange?.(d);
    const [a, b] = range;
    if (!a || b) onChange?.([d, null]);
    else onChange?.(d < a ? [d, a] : [a, d]);
  };
  const inRange = (d: Date) => {
    if (mode !== 'range') return false;
    const [a, b] = range; const end = b ?? hover;
    if (!a || !end) return false;
    const [lo, hi] = a < end ? [a, end] : [end, a];
    return d > lo && d < hi;
  };
  const isSelected = (d: Date) => (mode === 'single' ? sameDay(value as Date, d) : sameDay(range[0], d) || sameDay(range[1], d));

  const move = (dir: number) => setCursor(view === 'day' ? new Date(y, m + dir, 1) : view === 'month' ? new Date(y + dir, m, 1) : new Date(y + dir * 10, m, 1));
  const decade = Math.floor(y / 10) * 10;
  const title = view === 'day' ? `${monthNames[m]} ${y}` : view === 'month' ? String(y) : `${decade} – ${decade + 9}`;
  const today = startOfDay(new Date());

  return (
    <div className={s.calendar}>
      <div className={s.header}>
        <button type="button" className={s.nav} onClick={() => move(-1)} aria-label="Anterior"><Icon name="arrow-long" size={28} style={{ transform: 'rotate(180deg)' }} /></button>
        <button type="button" className={s.title} onClick={() => setView(view === 'day' ? 'month' : 'year')} disabled={view === 'year'} aria-live="polite">{title}</button>
        <button type="button" className={s.nav} onClick={() => move(1)} aria-label="Siguiente"><Icon name="arrow-long" size={28} /></button>
      </div>

      {view === 'day' && (
        <div className={s.grid} onMouseLeave={() => setHover(null)}>
          {/* Cada día lleva la fecha completa en aria-label, así que la cabecera es solo visual */}
          {weekdays.map((w) => <span key={w} className={s.weekday} aria-hidden>{w}</span>)}
          {days.map((d) => (
            <button key={d.toISOString()} type="button"
              className={cx(s.day, d.getMonth() !== m && s.outside, isSelected(d) && s.selected, inRange(d) && s.inRange, sameDay(d, today) && s.today)}
              aria-pressed={isSelected(d)} aria-label={d.toLocaleDateString(locale, { dateStyle: 'full' })}
              onMouseEnter={() => setHover(d)} onClick={() => selectDay(d)}>
              {d.getDate()}
            </button>
          ))}
        </div>
      )}
      {view === 'month' && (
        <div className={s.cells}>
          {monthNames.map((name, i) => (
            <button key={name} type="button" className={cx(s.cell, i === m && s.selected)} onClick={() => { setCursor(new Date(y, i, 1)); setView('day'); }}>{name}</button>
          ))}
        </div>
      )}
      {view === 'year' && (
        <div className={s.cells}>
          {Array.from({ length: 12 }, (_, i) => decade - 1 + i).map((yr) => (
            <button key={yr} type="button" className={cx(s.cell, yr === y && s.selected, (yr < decade || yr > decade + 9) && s.outside)} onClick={() => { setCursor(new Date(yr, m, 1)); setView('month'); }}>{yr}</button>
          ))}
        </div>
      )}
    </div>
  );
}
