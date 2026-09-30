import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';
const meta = {
  title: 'Componentes/Navegación/Footer', component: Footer, parameters: { layout: 'fullscreen' },
  args: {
    menu: [1, 2, 3, 4, 5, 6].map((n) => ({ label: `Menú ${n}`, href: `#${n}` })),
    phone: '+34 600 000 000', hours: 'L–V 9:00 – 18:00', address: <>Madrid,<br />Calle Ejemplo 1</>, email: 'hola@estudio.com',
    social: [{ icon: 'linkedin', href: '#li', label: 'LinkedIn' }, { icon: 'instagram', href: '#ig', label: 'Instagram' }, { icon: 'twitter', href: '#tw', label: 'X / Twitter' }],
    copyright: '© 2026 Estudio. Todos los derechos reservados', privacyHref: '#privacidad',
  },
} satisfies Meta<typeof Footer>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
