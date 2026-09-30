import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon, type IconName } from '../../icons/Icon';
import { Badge } from '../Badge/Badge';
import s from './NavigationBar.module.css';

export interface NavItem { id: string; label: string; icon?: IconName; href?: string; badge?: number; children?: NavItem[] }

export interface NavigationBarProps {
  items: NavItem[];
  activeId?: string;
  onNavigate?: (id: string) => void;
  /** Figma: Colour White/Black */
  theme?: 'light' | 'dark';
  /** Plegada: solo iconos (Figma: Folded=Yes) */
  folded?: boolean;
  onToggleFold?: () => void;
  header?: ReactNode;
}

/** Barra de navegación lateral de aplicación. Figma: Navigation bar Item / Components / Icon. */
export function NavigationBar({ items, activeId, onNavigate, theme = 'light', folded, onToggleFold, header }: NavigationBarProps) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const item = (it: NavItem, level: number): ReactNode => {
    const hasKids = !!it.children?.length; const isOpen = open.has(it.id);
    return (
      <li key={it.id}>
        <a href={it.href ?? '#'} className={cx(s.item, level > 0 && s.sub, it.id === activeId && s.active)} aria-current={it.id === activeId ? 'page' : undefined}
          title={folded ? it.label : undefined}
          onClick={(e) => { if (hasKids) { e.preventDefault(); setOpen((o) => { const n = new Set(o); n.has(it.id) ? n.delete(it.id) : n.add(it.id); return n; }); } else onNavigate?.(it.id); }}>
          {it.icon && (it.badge && folded ? <Badge type="processing" outlined><Icon name={it.icon} size={20} /></Badge> : <Icon name={it.icon} size={20} />)}
          {!folded && <span className={s.label}>{it.label}</span>}
          {!folded && it.badge !== undefined && <Badge type="processing" count={it.badge} />}
          {!folded && hasKids && <Icon name="chevron" size={14} className={cx(s.chev, isOpen && s.chevOpen)} />}
        </a>
        {hasKids && isOpen && !folded && <ul className={s.list}>{it.children!.map((c) => item(c, level + 1))}</ul>}
      </li>
    );
  };
  return (
    <nav className={cx(s.bar, s[theme], folded && s.folded)} aria-label="Navegación de la aplicación">
      <div className={s.head}>
        {!folded && header}
        {onToggleFold && <button type="button" className={s.fold} onClick={onToggleFold} aria-label={folded ? 'Expandir menú' : 'Plegar menú'}><Icon name="menu-arrow" size={24} style={folded ? { transform: 'scaleX(-1)' } : undefined} /></button>}
      </div>
      <ul className={s.list}>{items.map((i) => item(i, 0))}</ul>
    </nav>
  );
}
