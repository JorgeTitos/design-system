import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Pagination.module.css';

export interface PaginationProps {
  page: number;
  total: number;
  onChange: (page: number) => void;
  /** Páginas visibles a cada lado de la actual */
  siblings?: number;
}

function range(page: number, total: number, sib: number): (number | '…')[] {
  if (total <= 5 + sib * 2) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.max(2, page - sib), end = Math.min(total - 1, page + sib);
  return [1, ...(start > 2 ? ['…' as const] : []), ...Array.from({ length: end - start + 1 }, (_, i) => start + i), ...(end < total - 1 ? ['…' as const] : []), total];
}

/** Paginación con flechas y elipsis. Figma: Pagination (Minified/First/Central/Last page). */
export function Pagination({ page, total, onChange, siblings = 1 }: PaginationProps) {
  return (
    <nav aria-label="Paginación" className={s.nav}>
      {page > 1 && <button type="button" className={s.arrow} onClick={() => onChange(page - 1)} aria-label="Página anterior"><Icon name="arrow-long" size={24} style={{ transform: 'rotate(180deg)' }} /></button>}
      {range(page, total, siblings).map((p, i) =>
        p === '…' ? <span key={`e${i}`} className={s.ellipsis}>…</span> : (
          <button key={p} type="button" className={cx(s.page, p === page && s.current)} aria-current={p === page ? 'page' : undefined} onClick={() => onChange(p)}>{p}</button>
        ),
      )}
      {page < total && <button type="button" className={s.arrow} onClick={() => onChange(page + 1)} aria-label="Página siguiente"><Icon name="arrow-long" size={24} /></button>}
    </nav>
  );
}
