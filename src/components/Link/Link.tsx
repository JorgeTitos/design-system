import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import s from './Link.module.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Text Size Body-L / Body-M / Body-M-bold / Body-S / Body-XS */
  size?: 'l' | 'm' | 'm-bold' | 's' | 'xs';
}

/** Enlace de texto subrayado. Figma: Link. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ size = 's', className, ...rest }, ref) {
  return <a ref={ref} className={cx(s.link, s[size.replace('-', '_')], className)} {...rest} />;
});
