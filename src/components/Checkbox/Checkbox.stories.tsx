import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from './Checkbox';
const meta = { title: 'Componentes/Formularios/Checkbox', component: Checkbox, args: { label: 'Recordarme' } } satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Estados: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox label="Sin marcar" />
      <Checkbox label="Marcado" defaultChecked />
      <Checkbox label="Indeterminado" indeterminate />
      <Checkbox label="Error" error />
      <Checkbox label="Deshabilitado" disabled />
      <Checkbox label="Deshabilitado marcado" disabled defaultChecked />
    </div>
  ),
};
