import { useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Rating.module.css';

export interface RatingProps {
  /** Valor de 0 al máximo, admite medios (3.5) */
  value?: number;
  defaultValue?: number;
  max?: 3 | 4 | 5;
  /** Solo lectura: muestra la valoración sin permitir cambiarla */
  readOnly?: boolean;
  size?: number;
  onChange?: (value: number) => void;
}

/** Valoración con estrellas. Figma: Rate (Items triple/quadruple/quintuple · Rating 0–5 en medios). */
export function Rating({ value, defaultValue = 0, max = 5, readOnly, size = 24, onChange }: RatingProps) {
  const [inner, setInner] = useState(defaultValue);
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? value ?? inner;
  const stars = Array.from({ length: max }, (_, i) => {
    const fill = Math.max(0, Math.min(1, current - i));
    return (
      <span key={i} className={s.star} style={{ width: size, height: size }}>
        <Icon name="star" size={size} className={s.empty} />
        <span className={s.full} style={{ width: `${fill * 100}%` }}><Icon name="star" size={size} /></span>
      </span>
    );
  });
  if (readOnly) return <span className={s.rating} role="img" aria-label={`${current} de ${max} estrellas`}>{stars}</span>;
  return (
    <span className={s.rating} role="radiogroup" aria-label="Valoración" onMouseLeave={() => setHover(null)}>
      {stars.map((star, i) => (
        <button key={i} type="button" role="radio" aria-checked={Math.ceil(current) === i + 1} aria-label={`${i + 1} estrellas`} className={s.button}
          onMouseEnter={() => setHover(i + 1)} onClick={() => { setInner(i + 1); onChange?.(i + 1); }}>{star}</button>
      ))}
    </span>
  );
}
