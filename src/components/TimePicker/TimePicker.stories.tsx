import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { TimePicker, TimeColumns, type Time } from './TimePicker';
const meta = { title: 'Componentes/Formularios/TimePicker', component: TimePicker, args: { label: 'Hora' }, decorators: [(S) => <div style={{ width: 280, minHeight: 360 }}><S /></div>] } satisfies Meta<typeof TimePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ConSegundos: Story = { args: { seconds: true } };
export const Columnas: Story = { render: () => { const [t, setT] = useState<Time>({ h: 5, m: 4, s: 4 }); return <TimeColumns value={t} onChange={setT} seconds />; } };
