import { useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import s from './Tabs.module.css';

export interface TabItem { id: string; label: ReactNode; content?: ReactNode }

export interface TabsProps {
  items: TabItem[];
  defaultActive?: string;
  vertical?: boolean;
  onChange?: (id: string) => void;
}

/** Pestañas horizontales o verticales, navegables con flechas. Figma: Tab + Horizontal Tab bar (Vertical). */
export function Tabs({ items, defaultActive, vertical, onChange }: TabsProps) {
  const base = useId();
  const [active, setActive] = useState(defaultActive ?? items[0]?.id);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (id: string) => { setActive(id); onChange?.(id); };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const next = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    const j = (i + next + items.length) % items.length;
    refs.current[j]?.focus(); select(items[j].id);
  };
  const current = items.find((t) => t.id === active);
  return (
    <div className={cx(s.tabs, vertical && s.vertical)}>
      <div role="tablist" aria-orientation={vertical ? 'vertical' : 'horizontal'} className={s.bar}>
        {items.map((t, i) => (
          <button key={t.id} ref={(el) => { refs.current[i] = el; }} role="tab" id={`${base}-${t.id}`} aria-selected={t.id === active}
            aria-controls={`${base}-${t.id}-panel`} tabIndex={t.id === active ? 0 : -1}
            className={cx(s.tab, t.id === active && s.active)} onClick={() => select(t.id)} onKeyDown={(e) => onKey(e, i)}>
            {t.label}
          </button>
        ))}
      </div>
      {current?.content && <div role="tabpanel" id={`${base}-${current.id}-panel`} aria-labelledby={`${base}-${current.id}`} className={s.panel}>{current.content}</div>}
    </div>
  );
}
