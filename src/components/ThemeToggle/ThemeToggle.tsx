import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './ThemeToggle.module.css';

export interface ThemeToggleProps { dark: boolean; onChange: (dark: boolean) => void }

/** Interruptor sol/luna. Figma: Toggler Theme. El sistema aún no tiene modo oscuro: es solo el control. */
export function ThemeToggle({ dark, onChange }: ThemeToggleProps) {
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Modo oscuro" className={cx(s.toggle, dark && s.dark)} onClick={() => onChange(!dark)}>
      <span className={s.thumb}><Icon name={dark ? 'moon' : 'sun'} size={14} /></span>
    </button>
  );
}
