import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from './Toggle';
const meta = { title: 'Componentes/Formularios/Toggle', component: Toggle, args: { label: 'Notificaciones' } } satisfies Meta<typeof Toggle>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Activado: Story = { args: { defaultChecked: true } };
export const Deshabilitado: Story = { args: { disabled: true } };
