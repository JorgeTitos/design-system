import type { ImgHTMLAttributes } from 'react';
import { Icon } from '../../icons/Icon';
import s from './Image.module.css';

export type AspectRatio = '1:1' | '4:3' | '3:2' | '16:10' | '16:9' | '2:1' | '5:2' | '3:1' | '1.618:1' | '3:4' | '2:3' | '1:1.618';

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  ratio?: AspectRatio;
  /** Texto alternativo obligatorio. Usa "" si la imagen es decorativa */
  alt: string;
}

/** Imagen con proporción fija y placeholder si no hay src. Figma: image (12 proporciones · Placeholder). */
export function Image({ ratio = '16:9', src, alt, style, ...rest }: ImageProps) {
  const [w, h] = ratio.split(':').map(Number);
  return (
    <div className={s.frame} style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      {src ? <img src={src} alt={alt} className={s.img} {...rest} /> : <span className={s.placeholder} role="img" aria-label={alt || 'Imagen'}><Icon name="image" size={40} /></span>}
    </div>
  );
}
