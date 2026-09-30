import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from './Slider';
const meta = { title: 'Componentes/Formularios/Slider', component: Slider, decorators: [(S) => <div style={{ width: 300, paddingTop: 40 }}><S /></div>] } satisfies Meta<typeof Slider>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Rango: Story = { args: { defaultValue: [20, 70] } };
export const ConValorYEtiquetas: Story = { args: { defaultValue: [20, 70], showValue: true, showLabels: true, format: (v: number) => `${v}%` } };
