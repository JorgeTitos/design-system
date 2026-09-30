import type { Meta, StoryObj } from '@storybook/react';
import { Tooltip } from './Tooltip';
import { Button } from '../Button/Button';
const meta = { title: 'Componentes/Datos/Tooltip', component: Tooltip, args: { content: 'Guarda sin publicar', children: <Button variant="secondary">Pasa el ratón</Button> }, decorators: [(S) => <div style={{ padding: 60 }}><S /></div>] } satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Arriba: Story = {};
export const Abajo: Story = { args: { placement: 'bottom' } };
export const Derecha: Story = { args: { placement: 'right' } };
