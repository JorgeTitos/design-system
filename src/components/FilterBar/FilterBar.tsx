import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import { Tag } from '../Tag/Tag';
import s from './FilterBar.module.css';

export type Density = 'L' | 'M' | 'S';

export interface FilterBarProps {
  /** Filtros aplicados, se muestran como Tags que se pueden quitar */
  active?: { id: string; label: string }[];
  onRemove?: (id: string) => void;
  onClearAll?: () => void;
  /** Controles de orden y filtro (normalmente Select pequeños) */
  controls?: ReactNode;
  density?: Density;
  onDensityChange?: (d: Density) => void;
  /** Texto de resultados: "24 resultados" (Figma: Result) */
  result?: ReactNode;
}

const densityIcons: Record<Density, IconName> = { L: 'view-l', M: 'view-m', S: 'view-s' };

/** Barra de filtros y ordenación para listados y tablas. Figma: Filter + Filter components + Filter Display density. */
export function FilterBar({ active = [], onRemove, onClearAll, controls, density, onDensityChange, result }: FilterBarProps) {
  return (
    <div className={s.bar}>
      <div className={s.row}>
        <div className={s.controls}>{controls}</div>
        {result && <span className={s.result}>{result}</span>}
        {density && onDensityChange && (
          <div className={s.density} role="radiogroup" aria-label="Densidad">
            {(Object.keys(densityIcons) as Density[]).map((d) => (
              <button key={d} type="button" role="radio" aria-checked={d === density} aria-label={`Densidad ${d}`} className={cx(s.dBtn, d === density && s.dOn)} onClick={() => onDensityChange(d)}>
                <Icon name={densityIcons[d]} size={24} />
              </button>
            ))}
          </div>
        )}
      </div>
      {active.length > 0 && (
        <div className={s.chips}>
          {active.map((f) => <Tag key={f.id} size="S" onRemove={onRemove ? () => onRemove(f.id) : undefined}>{f.label}</Tag>)}
          {onClearAll && <button type="button" className={s.clear} onClick={onClearAll}>Borrar filtros</button>}
        </div>
      )}
    </div>
  );
}
