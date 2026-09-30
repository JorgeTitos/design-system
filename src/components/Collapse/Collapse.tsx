import { useId, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Collapse.module.css';

export interface CollapseProps {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}

/** Sección desplegable (acordeón, FAQ). Figma: Collapse (Close / Open / Open + content). */
export function Collapse({ title, children, defaultOpen }: CollapseProps) {
  const id = useId();
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className={s.collapse}>
      <button type="button" className={s.header} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <Icon name="chevron" size={16} className={cx(s.arrow, open && s.open)} />
        <span>{title}</span>
      </button>
      <div id={id} role="region" hidden={!open} className={s.content}>{children}</div>
    </div>
  );
}
