import { useId, useState } from 'react';
import { cx } from '../../utils/cx';
import s from './Slider.module.css';

export interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  /** Un número = valor único. Dos números = rango (Figma: Type=Range) */
  defaultValue?: number | [number, number];
  onChange?: (value: number | [number, number]) => void;
  /** Muestra el valor sobre el tirador (Figma: Value=Yes) */
  showValue?: boolean;
  /** Muestra etiquetas de mínimo y máximo (Figma: Label=Yes) */
  showLabels?: boolean;
  format?: (v: number) => string;
  disabled?: boolean;
  'aria-label'?: string;
}

/** Deslizador de valor o rango. Figma: Slider (Default/Range · Value · Label · Input). */
export function Slider({ min = 0, max = 100, step = 1, defaultValue = 50, onChange, showValue, showLabels, format = String, disabled, 'aria-label': ariaLabel = 'Valor' }: SliderProps) {
  const id = useId();
  const isRange = Array.isArray(defaultValue);
  const [vals, setVals] = useState<number[]>(isRange ? [...defaultValue] : [defaultValue as number]);
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const update = (i: number, v: number) => {
    const next = [...vals];
    next[i] = isRange ? (i === 0 ? Math.min(v, vals[1]) : Math.max(v, vals[0])) : v;
    setVals(next);
    onChange?.(isRange ? [next[0], next[1]] as [number, number] : next[0]);
  };
  const start = isRange ? pct(vals[0]) : 0;
  const end = pct(vals[isRange ? 1 : 0]);
  return (
    <div className={cx(s.slider, disabled && s.disabled)}>
      <div className={s.track}>
        <div className={s.fill} style={{ left: `${start}%`, width: `${end - start}%` }} />
        {vals.map((v, i) => (
          <div key={i}>
            {showValue && <span className={s.bubble} style={{ left: `${pct(v)}%` }}>{format(v)}</span>}
            <input
              id={`${id}-${i}`} type="range" className={s.range} min={min} max={max} step={step} value={v} disabled={disabled}
              aria-label={isRange ? `${ariaLabel} ${i === 0 ? 'mínimo' : 'máximo'}` : ariaLabel}
              onChange={(e) => update(i, Number(e.target.value))}
            />
          </div>
        ))}
      </div>
      {showLabels && <div className={s.labels}><span>{format(min)}</span><span>{format(max)}</span></div>}
    </div>
  );
}
