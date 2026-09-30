import { Icon } from '../../icons/Icon';

export interface LogoProps {
  /** Figma: Size L (200) / M (127) / S (76) */
  size?: 'S' | 'M' | 'L';
  /** Nombre de la marca para lectores de pantalla */
  label?: string;
}

const widths = { S: 76, M: 127, L: 200 };

/** Logotipo. Hereda el color del texto: pon color blanco sobre fondos oscuros. Figma: logo. */
export function Logo({ size = 'M', label = 'Logo' }: LogoProps) {
  return <Icon name="logo" size={widths[size]} label={label} />;
}
