import { useId, useRef, useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { useClickOutside } from '../../hooks/useClickOutside';
import c from '../Field/control.module.css';
import s from './Search.module.css';

export interface SearchProps {
  placeholder?: string;
  /** Resultados sugeridos para el texto actual. Si se pasa [], se muestra "No encontrado" */
  results?: string[];
  onSearch?: (query: string) => void;
  onSelect?: (result: string) => void;
  'aria-label'?: string;
}

/** Buscador con sugerencias. Figma: Search (Active · Result · Not found). */
export function Search({ placeholder = 'Buscar', results, onSearch, onSelect, 'aria-label': ariaLabel = 'Buscar' }: SearchProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  useClickOutside(ref, () => setOpen(false), open);
  const show = open && q.length > 0 && results !== undefined;
  return (
    <div ref={ref} className={s.wrap}>
      <div className={cx(c.control, s.box)}>
        <Icon name="search" size={20} className={s.icon} />
        <input
          className={c.native} type="search" value={q} placeholder={placeholder} aria-label={ariaLabel}
          role="combobox" aria-expanded={show} aria-controls={`${id}-results`}
          onChange={(e) => { setQ(e.target.value); setOpen(true); onSearch?.(e.target.value); }}
          onKeyDown={(e) => e.key === 'Enter' && onSearch?.(q)}
        />
        {q && <button type="button" className={c.iconButton} aria-label="Borrar búsqueda" onClick={() => { setQ(''); onSearch?.(''); }}><Icon name="close" size={16} /></button>}
      </div>
      {show && (
        <ul id={`${id}-results`} role="listbox" className={s.results}>
          {results!.length === 0 ? <li className={s.empty}>No se ha encontrado nada para «{q}»</li>
            : results!.map((r) => <li key={r} role="option" aria-selected={false} className={s.item} onClick={() => { setQ(r); setOpen(false); onSelect?.(r); }}>{r}</li>)}
        </ul>
      )}
    </div>
  );
}
