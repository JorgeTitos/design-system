import { Fragment } from 'react';
import s from './Breadcrumbs.module.css';

export interface Crumb { label: string; href?: string }

export interface BreadcrumbsProps {
  items: Crumb[];
  /** line: separador "—" · text: separador "/" (Figma: Type Line/Text) */
  separator?: 'line' | 'text';
}

/** Migas de pan. El último elemento es la página actual. Figma: Breadcrumb. */
export function Breadcrumbs({ items, separator = 'text' }: BreadcrumbsProps) {
  return (
    <nav aria-label="Migas de pan">
      <ol className={s.list}>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <Fragment key={i}>
              <li>{last || !c.href ? <span className={last ? s.current : s.item} aria-current={last ? 'page' : undefined}>{c.label}</span> : <a href={c.href} className={s.item}>{c.label}</a>}</li>
              {!last && <li aria-hidden className={s.sep}>{separator === 'line' ? '—' : '/'}</li>}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
