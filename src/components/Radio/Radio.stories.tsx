import type { Meta, StoryObj } from '@storybook/react';
import { Radio } from './Radio';
const meta = { title: 'Componentes/Formularios/Radio', component: Radio, args: { label: 'Opción', name: 'demo' } } satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Grupo: Story = {
  render: () => (
    <fieldset style={{ border: 0, padding: 0, display: 'grid', gap: 12 }}>
      <legend style={{ marginBottom: 8 }}>Plan</legend>
      <Radio name="plan" label="Mensual" defaultChecked />
      <Radio name="plan" label="Anual" />
      <Radio name="plan" label="Error" error />
      <Radio name="plan" label="No disponible" disabled />
    </fieldset>
  ),
};
