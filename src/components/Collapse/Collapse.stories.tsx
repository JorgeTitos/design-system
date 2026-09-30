import type { Meta, StoryObj } from '@storybook/react';
import { Collapse } from './Collapse';
const meta = { title: 'Componentes/Datos/Collapse', component: Collapse, args: { title: '¿Cuánto tarda un proyecto?', children: 'Depende del alcance: un rediseño de web suele llevar entre 4 y 8 semanas.' }, decorators: [(S) => <div style={{ width: 320 }}><S /></div>] } satisfies Meta<typeof Collapse>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Cerrado: Story = {};
export const Abierto: Story = { args: { defaultOpen: true } };
