import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from './Breadcrumbs';
const meta = { title: 'Componentes/Navegación/Breadcrumbs', component: Breadcrumbs, args: { items: [{ label: 'Inicio', href: '#' }, { label: 'Proyectos', href: '#' }, { label: 'Clínica Norte' }] } } satisfies Meta<typeof Breadcrumbs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Texto: Story = {};
export const Línea: Story = { args: { separator: 'line' } };
