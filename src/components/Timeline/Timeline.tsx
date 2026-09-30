import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Timeline.module.css';

export interface TimelineItem { title: ReactNode; date?: string; description?: ReactNode }

export interface TimelineProps {
  items: TimelineItem[];
  /** Índice del evento actual (punto relleno) */
  current?: number;
}

/** Línea de tiempo vertical de eventos. Figma: Timeline + Timeline component (Current · Trail). */
export function Timeline({ items, current }: TimelineProps) {
  return (
    <ol className={s.timeline}>
      {items.map((it, i) => (
        <li key={i} className={cx(s.item, i === current && s.current)}>
          <span className={s.dot} aria-hidden />
          <div className={s.body}>
            {it.date && <time className={s.date}>{it.date}</time>}
            <span className={s.title}>{it.title}</span>
            {it.description && <span className={s.desc}>{it.description}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
