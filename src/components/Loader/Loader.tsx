import { cx } from '../../utils/cx';
import s from './Loader.module.css';

export interface LoaderProps { size?: number; label?: string; className?: string }

/** Indicador de carga: 8 puntos en círculo. Figma: Loader / Loader Circle. */
export function Loader({ size = 54, label = 'Cargando', className }: LoaderProps) {
  return (
    <span role="status" aria-label={label} className={cx(s.loader, className)} style={{ width: size, height: size }}>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className={s.dot} style={{ transform: `rotate(${i * 45}deg) translateY(-${size / 2 - size / 12}px)`, animationDelay: `${i * 0.1}s`, width: size / 6.75, height: size / 6.75 }} />
      ))}
    </span>
  );
}
