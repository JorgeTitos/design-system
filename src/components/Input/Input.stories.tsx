import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta = {
  title: 'Componentes/Formularios/Input',
  component: Input,
  args: { label: 'Email', placeholder: 'tu@email.com' },
  decorators: [(S) => <div style={{ width: 280 }}><S /></div>],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Relleno: Story = { args: { defaultValue: 'jorge@jorgetitos.com' } };
export const Error: Story = { args: { defaultValue: 'jorge@', error: 'Introduce un email válido' } };
export const Deshabilitado: Story = { args: { disabled: true, defaultValue: 'No editable' } };
export const Contraseña: Story = { args: { label: 'Contraseña', type: 'password', placeholder: '••••••••' } };
export const ConIcono: Story = { args: { label: 'Fecha', iconRight: 'calendar', placeholder: 'dd/mm/aaaa' } };
export const Pequeño: Story = { args: { size: 'S', label: undefined } };
