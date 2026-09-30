import type { Meta, StoryObj } from '@storybook/react';
import { Header, HeaderLogin } from './Header';
import { Search } from '../Search/Search';
const menu = [1, 2, 3, 4, 5, 6].map((n) => ({ label: `Menú ${n}`, href: `#${n}`, active: n === 3 }));
const meta = { title: 'Componentes/Navegación/Header', component: Header, args: { menu }, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Claro: Story = { args: { actions: <HeaderLogin />, center: <div style={{ width: 240 }}><Search /></div> } };
export const Oscuro: Story = {
  args: {
    theme: 'dark', actions: <HeaderLogin />,
    center: <><span style={{ display: 'grid' }}><span>+34 600 000 000</span><small style={{ opacity: .6 }}>L–V 9:00 – 18:00</small></span><span style={{ display: 'grid' }}><span>hola@estudio.com</span><small style={{ color: 'var(--color-text-action-default)' }}>Pide presupuesto</small></span></>,
  },
};
export const Móvil: Story = { args: { actions: <HeaderLogin /> }, decorators: [(S) => <div style={{ width: 360 }}><S /></div>] };
