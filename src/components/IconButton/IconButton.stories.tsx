import type { Meta, StoryObj } from '@storybook/react';
import { IconButton } from './IconButton';

const meta = { title: 'Componentes/Básicos/IconButton', component: IconButton, args: { icon: 'add-box', label: 'Añadir' } } satisfies Meta<typeof IconButton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <IconButton icon="add-box" label="Añadir" />
      <IconButton icon="save" label="Guardar" />
      <IconButton icon="clip" label="Adjuntar" />
      <IconButton icon="delete" label="Eliminar" disabled />
    </div>
  ),
};
