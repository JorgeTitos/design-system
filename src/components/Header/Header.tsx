import { useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import { Logo } from '../Logo/Logo';
import s from './Header.module.css';

export interface MenuLink { label: string; href: string; active?: boolean }

export interface HeaderProps {
  menu: MenuLink[];
  /** Figma: Color txt Black/White. dark = fondo oscuro con texto blanco */
  theme?: 'light' | 'dark';
  /** Zona central opcional: teléfono, email, buscador… (Figma: Header Phone / E-mail / Search) */
  center?: ReactNode;
  /** Zona derecha: login/registro o usuario (Figma: Header Login) */
  actions?: ReactNode;
  logo?: ReactNode;
}

/** Cabecera de web con logo, menú y acciones. En móvil el menú se pliega. Figma: Header + Header Mob + Header Menu_item. */
export function Header({ menu, theme = 'light', center, actions, logo }: HeaderProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className={cx(s.header, s[theme])}>
      <div className={s.top}>
        <a href="/" className={s.logo}>{logo ?? <Logo size="M" />}</a>
        {center && <div className={s.center}>{center}</div>}
        {actions && <div className={s.actions}>{actions}</div>}
        <button type="button" className={s.burger} aria-expanded={open} aria-controls="header-menu" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
      <nav id="header-menu" aria-label="Principal" className={cx(s.nav, open && s.navOpen)}>
        <ul className={s.menu}>
          {menu.map((m) => <li key={m.href}><a href={m.href} className={cx(s.item, m.active && s.active)} aria-current={m.active ? 'page' : undefined}>{m.label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}

/** Enlaces de acceso/registro. Figma: Header Login (Log in / Sign up). */
export function HeaderLogin({ onLogin, onSignup }: { onLogin?: () => void; onSignup?: () => void }) {
  return (
    <span className={s.login}>
      <Icon name="person" size={20} />
      <button type="button" onClick={onLogin}>Entrar</button>
      <span aria-hidden>/</span>
      <button type="button" className={s.signup} onClick={onSignup}>Regístrate</button>
    </span>
  );
}
