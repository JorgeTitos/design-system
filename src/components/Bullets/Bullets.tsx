import { cx } from '../../utils/cx';
import s from './Bullets.module.css';

export interface BulletsProps {
  count: number;
  active: number;
  onChange?: (index: number) => void;
  /** dots: puntos · numbers: "01 / 05" (Figma: Bullet / Number) */
  variant?: 'dots' | 'numbers';
  /** Para usar sobre imagen oscura (los puntos de Figma son blancos) */
  onDark?: boolean;
}

/** Indicador de posición para carruseles. Figma: Bullet (Number/Number Vertical/Bullet/Multiple bullets). */
export function Bullets({ count, active, onChange, variant = 'dots', onDark }: BulletsProps) {
  const pad = (n: number) => String(n).padStart(2, '0');
  if (variant === 'numbers') return <span className={cx(s.numbers, onDark && s.dark)}><strong>{pad(active + 1)}</strong> / {pad(count)}</span>;
  return (
    <div className={cx(s.dots, onDark && s.dark)} role="tablist" aria-label="Diapositivas">
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" role="tab" aria-selected={i === active} aria-label={`Diapositiva ${i + 1}`} className={cx(s.dot, i === active && s.active)} onClick={() => onChange?.(i)} />
      ))}
    </div>
  );
}
