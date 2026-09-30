import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './DatePicker';
const meta = { title: 'Componentes/Formularios/DatePicker', component: DatePicker, args: { label: 'Fecha de inicio' }, decorators: [(S) => <div style={{ width: 280, minHeight: 440 }}><S /></div>] } satisfies Meta<typeof DatePicker>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
