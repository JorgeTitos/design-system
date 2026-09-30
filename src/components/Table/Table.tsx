import { Fragment, useMemo, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Checkbox } from '../Checkbox/Checkbox';
import s from './Table.module.css';

export interface Column<T> {
  key: keyof T & string;
  title: ReactNode;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
  width?: number | string;
  /** Contenido personalizado de la celda (Tag, Status, User, Toggle…) */
  render?: (row: T) => ReactNode;
}

export interface TableProps<T extends { id: string | number }> {
  columns: Column<T>[];
  data: T[];
  /** Altura de fila: S 32 · M 48 · L 64 (Figma: Size) */
  size?: 'S' | 'M' | 'L';
  /** Filas alternas con fondo (Figma: Type Odd/Even) */
  striped?: boolean;
  /** Separadores verticales entre columnas (Figma: Line) */
  bordered?: boolean;
  selectable?: boolean;
  onSelect?: (ids: T['id'][]) => void;
  /** Contenido extra al desplegar una fila (Figma: Open Row) */
  renderExpanded?: (row: T) => ReactNode;
  empty?: ReactNode;
  caption?: string;
}

type Sort = { key: string; dir: 'asc' | 'desc' } | null;

/** Tabla de datos con orden, selección y filas desplegables. Figma: Table Header/Header Cell/Row/Cell/Open Row. */
export function Table<T extends { id: string | number }>({ columns, data, size = 'M', striped, bordered, selectable, onSelect, renderExpanded, empty, caption }: TableProps<T>) {
  const [sort, setSort] = useState<Sort>(null);
  const [selected, setSelected] = useState<Set<T['id']>>(new Set());
  const [open, setOpen] = useState<Set<T['id']>>(new Set());

  const rows = useMemo(() => {
    if (!sort) return data;
    return [...data].sort((a, b) => {
      const va = a[sort.key as keyof T], vb = b[sort.key as keyof T];
      const r = typeof va === 'number' && typeof vb === 'number' ? va - vb : String(va).localeCompare(String(vb), 'es');
      return sort.dir === 'asc' ? r : -r;
    });
  }, [data, sort]);

  const toggleSort = (key: string) => setSort((p) => (p?.key !== key ? { key, dir: 'asc' } : p.dir === 'asc' ? { key, dir: 'desc' } : null));
  const updateSel = (next: Set<T['id']>) => { setSelected(next); onSelect?.([...next]); };
  const allSel = data.length > 0 && selected.size === data.length;
  const cols = columns.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0);

  return (
    <div className={s.scroll}>
      <table className={cx(s.table, s[size], striped && s.striped, bordered && s.bordered)}>
        {caption && <caption className={s.caption}>{caption}</caption>}
        <thead>
          <tr>
            {renderExpanded && <th className={s.narrow} aria-label="Desplegar" />}
            {selectable && (
              <th className={s.narrow}>
                <Checkbox aria-label="Seleccionar todas" checked={allSel} indeterminate={selected.size > 0 && !allSel}
                  onChange={() => updateSel(allSel ? new Set() : new Set(data.map((r) => r.id)))} />
              </th>
            )}
            {columns.map((c) => {
              const dir = sort?.key === c.key ? sort.dir : null;
              return (
                <th key={c.key} style={{ width: c.width, textAlign: c.align }} aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : undefined}>
                  {c.sortable ? (
                    <button type="button" className={s.sortBtn} onClick={() => toggleSort(c.key)}>
                      {c.title}
                      <span className={s.sortIcon} aria-hidden>
                        <Icon name="chevron-down" size={8} className={cx(s.up, dir === 'asc' && s.on)} />
                        <Icon name="chevron-down" size={8} className={cx(dir === 'desc' && s.on)} />
                      </span>
                    </button>
                  ) : c.title}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={cols} className={s.empty}>{empty ?? 'Sin datos'}</td></tr>}
          {rows.map((row) => {
            const isOpen = open.has(row.id);
            return (
              <Fragment key={row.id}>
                <tr className={cx(selected.has(row.id) && s.selectedRow)}>
                  {renderExpanded && (
                    <td className={s.narrow}>
                      <button type="button" className={s.expand} aria-expanded={isOpen} aria-label={isOpen ? 'Contraer fila' : 'Desplegar fila'}
                        onClick={() => setOpen((o) => { const n = new Set(o); n.has(row.id) ? n.delete(row.id) : n.add(row.id); return n; })}>
                        <Icon name="chevron" size={14} className={cx(s.chev, isOpen && s.chevOpen)} />
                      </button>
                    </td>
                  )}
                  {selectable && (
                    <td className={s.narrow}>
                      <Checkbox aria-label="Seleccionar fila" checked={selected.has(row.id)}
                        onChange={() => { const n = new Set(selected); n.has(row.id) ? n.delete(row.id) : n.add(row.id); updateSel(n); }} />
                    </td>
                  )}
                  {columns.map((c) => <td key={c.key} style={{ textAlign: c.align }}>{c.render ? c.render(row) : String(row[c.key] ?? '')}</td>)}
                </tr>
                {renderExpanded && isOpen && <tr className={s.expanded}><td colSpan={cols}>{renderExpanded(row)}</td></tr>}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
