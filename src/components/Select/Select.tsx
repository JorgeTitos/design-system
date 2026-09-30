import { useCallback, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Field } from '../Field/Field';
import { Tag } from '../Tag/Tag';
import { useClickOutside } from '../../hooks/useClickOutside';
import c from '../Field/control.module.css';
import s from './Select.module.css';

export interface SelectOption { value: string; label: string }

export interface SelectProps {
  options: SelectOption[];
  label?: ReactNode;
  placeholder?: string;
  error?: ReactNode;
  disabled?: boolean;
  size?: 'S' | 'M';
  /** Selección múltiple con casillas; lo elegido se muestra como Tags */
  multiple?: boolean;
  /** Permite escribir para filtrar opciones (Figma: Combobox=Yes) */
  searchable?: boolean;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
}

/** Desplegable de selección simple o múltiple. Figma: Input/Dropdown (Type=Dropdown) + Open Dropdown. */
export function Select({ options, label, placeholder = 'Selecciona', error, disabled, size = 'M', multiple, searchable, value, defaultValue = [], onChange }: SelectProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [inner, setInner] = useState<string[]>(defaultValue);
  const [active, setActive] = useState(0);
  const selected = value ?? inner;
  const close = useCallback(() => { setOpen(false); setQuery(''); }, []);
  useClickOutside(ref, close, open);

  const filtered = useMemo(() => options.filter((o) => o.label.toLowerCase().includes(query.toLowerCase())), [options, query]);
  const commit = (v: string[]) => { setInner(v); onChange?.(v); };
  const pick = (o: SelectOption) => {
    if (multiple) commit(selected.includes(o.value) ? selected.filter((x) => x !== o.value) : [...selected, o.value]);
    else { commit([o.value]); close(); }
  };
  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v;

  const onKey = (e: React.KeyboardEvent) => {
    if (disabled) return;
    if (!open && ['Enter', ' ', 'ArrowDown'].includes(e.key)) { e.preventDefault(); setOpen(true); return; }
    if (!open) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === 'Enter' && filtered[active]) { e.preventDefault(); pick(filtered[active]); }
  };

  return (
    <Field id={id} label={label} error={error}>
      <div ref={ref} className={s.wrap} onKeyDown={onKey}>
        <div
          id={id} role="combobox" tabIndex={disabled ? -1 : 0}
          aria-labelledby={label ? `${id}-label` : undefined} aria-label={label ? undefined : placeholder} aria-expanded={open} aria-controls={`${id}-list`} aria-disabled={disabled}
          aria-invalid={!!error || undefined}
          className={cx(c.control, size === 'S' && c.S, s.trigger, open && s.open, error && c.invalid, disabled && c.disabled)}
          onClick={() => !disabled && setOpen((o) => !o)}
        >
          <div className={s.values}>
            {multiple && selected.length > 0
              ? selected.map((v) => <Tag key={v} size="S" onRemove={() => commit(selected.filter((x) => x !== v))}>{labelOf(v)}</Tag>)
              : selected.length > 0 ? <span>{labelOf(selected[0])}</span> : <span className={s.placeholder}>{placeholder}</span>}
          </div>
          <Icon name="chevron-down" size={12} className={cx(s.chevron, open && s.up)} />
        </div>
        {open && (
          <div className={s.menu}>
            {searchable && (
              <div className={s.search}>
                <Icon name="search" size={20} />
                <input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setActive(0); }} placeholder="Buscar" aria-label="Buscar opción" />
              </div>
            )}
            <ul id={`${id}-list`} role="listbox" aria-labelledby={label ? `${id}-label` : undefined} aria-label={label ? undefined : placeholder} aria-multiselectable={multiple || undefined} className={s.list}>
              {filtered.map((o, i) => {
                const isSel = selected.includes(o.value);
                return (
                  <li key={o.value} role="option" aria-selected={isSel} className={cx(s.option, (multiple ? i === active : isSel) && s.selected, i === active && s.active)}
                    onMouseEnter={() => setActive(i)} onClick={() => pick(o)}>
                    {multiple && <span className={cx(s.check, isSel && s.checked)}>{isSel && <Icon name="check" size={12} />}</span>}
                    {o.label}
                  </li>
                );
              })}
              {filtered.length === 0 && <li className={s.empty}>Sin resultados</li>}
            </ul>
          </div>
        )}
      </div>
    </Field>
  );
}
