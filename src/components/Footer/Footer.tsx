import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../icons/Icon';
import { Logo } from '../Logo/Logo';
import s from './Footer.module.css';

export interface FooterProps {
  menu: { label: string; href: string }[];
  phone?: string;
  hours?: string;
  address?: ReactNode;
  email?: string;
  social?: { icon: IconName; href: string; label: string }[];
  copyright?: string;
  privacyHref?: string;
}

/** Pie de página oscuro con menú, contacto y redes. Figma: Footer Mob + Footer_item + Footer Components. */
export function Footer({ menu, phone, hours, address, email, social = [], copyright, privacyHref }: FooterProps) {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <nav aria-label="Pie de página"><ul className={s.menu}>{menu.map((m) => <li key={m.href}><a href={m.href}>{m.label}</a></li>)}</ul></nav>
        <div className={s.contact}>
          {phone && <div><a href={`tel:${phone.replace(/\s/g, '')}`} className={s.phone}>{phone}</a>{hours && <p className={s.small}>{hours}</p>}</div>}
          {address && <address className={s.address}>{address}</address>}
          {email && <a href={`mailto:${email}`} className={s.email}>{email}</a>}
          {social.length > 0 && <div className={s.social}>{social.map((x) => <a key={x.href} href={x.href} aria-label={x.label}><Icon name={x.icon} size={24} /></a>)}</div>}
        </div>
      </div>
      <div className={s.bottom}>
        <Logo size="M" />
        <div className={s.legal}>
          {copyright && <p>{copyright}</p>}
          {privacyHref && <a href={privacyHref}>Política de privacidad</a>}
        </div>
      </div>
    </footer>
  );
}
