import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta = {
  title: 'Componentes/Básicos/Button',
  component: Button,
  args: { children: 'Guardar', variant: 'main', size: 'M' },
  argTypes: { iconLeft: { control: 'text' }, iconRight: { control: 'text' } },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Text: Story = { args: { variant: 'text' } };
export const ConIconos: Story = { args: { iconLeft: 'save', iconRight: 'save' } };
export const Cargando: Story = { args: { loading: true } };
export const Deshabilitado: Story = { args: { disabled: true } };

/** Matriz completa como en Figma: 3 tipos × 3 tamaños */
export const Matriz: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', gap: 24, alignItems: 'center' }}>
      {(['L', 'M', 'S'] as const).flatMap((size) =>
        (['main', 'secondary', 'text'] as const).map((variant) => (
          <Button key={size + variant} size={size} variant={variant} iconLeft="save" iconRight="save">Button</Button>
        )),
      )}
    </div>
  ),
};
