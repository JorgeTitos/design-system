import { cx } from '../../utils/cx';
import { Avatar } from '../Avatar/Avatar';
import s from './User.module.css';

export interface UserProps {
  name: string;
  /** Texto secundario: rol, email… (Figma: M+Info) */
  info?: string;
  src?: string;
  size?: 'S' | 'M';
}

/** Avatar + nombre (+ info). Figma: User (S / M / M+Info). */
export function User({ name, info, src, size = 'M' }: UserProps) {
  return (
    <span className={cx(s.user, s[size])}>
      <Avatar name={name} src={src} size={size === 'S' ? 24 : 36} />
      <span className={s.text}>
        <span className={s.name}>{name}</span>
        {info && <span className={s.info}>{info}</span>}
      </span>
    </span>
  );
}
