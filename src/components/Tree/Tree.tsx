import { useState } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Checkbox } from '../Checkbox/Checkbox';
import s from './Tree.module.css';

export interface TreeNode { id: string; label: string; children?: TreeNode[] }

export interface TreeProps {
  data: TreeNode[];
  /** Muestra casillas para seleccionar nodos (Figma: Checkbox=Yes) */
  checkable?: boolean;
  defaultExpanded?: string[];
  onCheck?: (ids: string[]) => void;
}

/** Árbol jerárquico con niveles desplegables. Figma: Tree (Level 1–6 · Checkbox · Arrow). */
export function Tree({ data, checkable, defaultExpanded = [], onCheck }: TreeProps) {
  const [expanded, setExpanded] = useState(new Set(defaultExpanded));
  const [checked, setChecked] = useState(new Set<string>());
  const toggle = (id: string) => setExpanded((e) => { const n = new Set(e); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const check = (id: string) => setChecked((c) => { const n = new Set(c); n.has(id) ? n.delete(id) : n.add(id); onCheck?.([...n]); return n; });

  const render = (nodes: TreeNode[], level: number) => (
    <ul role={level === 0 ? 'tree' : 'group'} className={s.list}>
      {nodes.map((n) => {
        const hasKids = !!n.children?.length; const open = expanded.has(n.id);
        return (
          <li key={n.id} role="treeitem" aria-expanded={hasKids ? open : undefined} aria-level={level + 1}>
            <div className={s.row} style={{ paddingLeft: level * 12 + (hasKids ? 0 : 24) }}>
              {hasKids && <button type="button" className={s.arrow} onClick={() => toggle(n.id)} aria-label={open ? 'Contraer' : 'Expandir'}><Icon name="chevron" size={14} className={cx(s.chev, open && s.open)} /></button>}
              {checkable ? <Checkbox label={n.label} checked={checked.has(n.id)} onChange={() => check(n.id)} /> : <span className={s.label}>{n.label}</span>}
            </div>
            {hasKids && open && render(n.children!, level + 1)}
          </li>
        );
      })}
    </ul>
  );
  return render(data, 0);
}
