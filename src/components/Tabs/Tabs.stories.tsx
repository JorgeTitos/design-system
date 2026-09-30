import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';
const items = [{ id: 'a', label: 'Resumen', content: 'Contenido del resumen' }, { id: 'b', label: 'Detalles', content: 'Contenido de detalles' }, { id: 'c', label: 'Historial', content: 'Contenido del historial' }];
const meta = { title: 'Componentes/Datos/Tabs', component: Tabs, args: { items } } satisfies Meta<typeof Tabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Horizontal: Story = {};
export const Vertical: Story = { args: { vertical: true } };
