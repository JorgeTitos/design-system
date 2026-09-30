import { cx } from '../../utils/cx';
import { Icon } from '../../icons/Icon';
import s from './Avatar.module.css';

export interface AvatarProps {
  /** Nombre de la persona: se usa para las iniciales y el texto alternativo */
  name?: string;
  src?: string;
  size?: number;
  className?: string;
}

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

/** Avatar circular: foto, iniciales o icono genérico. Figma: Avatar (Icon/Picture/Text). */
export function Avatar({ name, src, size = 36, className }: AvatarProps) {
  return (
    <span className={cx(s.avatar, className)} style={{ width: size, height: size, fontSize: size * 0.39 }} role="img" aria-label={name ?? 'Usuario'}>
      {src ? <img src={src} alt="" className={s.img} /> : name ? initials(name) : <Icon name="person" size={size * 0.6} />}
    </span>
  );
}
