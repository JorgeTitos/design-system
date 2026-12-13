import type { Meta, StoryObj } from '@storybook/react';
import { Tree } from './Tree';
const data = [{ id: '1', label: 'Proyectos', children: [{ id: '1.1', label: 'Clínica Norte', children: [{ id: '1.1.1', label: 'Fase 2' }] }, { id: '1.2', label: 'Estudio Alba' }] }, { id: '2', label: 'Plantillas' }];
const meta = { title: 'Componentes/Datos/Tree', component: Tree, args: { data, defaultExpanded: ['1', '1.1'] } } satisfies Meta<typeof Tree>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ConCasillas: Story = { args: { checkable: true } };
