import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, type DateRange } from './Calendar';
const meta = { title: 'Componentes/Formularios/Calendar', component: Calendar } satisfies Meta<typeof Calendar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const FechaÚnica: Story = { render: () => { const [v, setV] = useState<Date | null>(new Date()); return <Calendar value={v} onChange={(d) => setV(d as Date)} />; } };
export const Rango: Story = { render: () => { const [v, setV] = useState<DateRange>([null, null]); return <Calendar mode="range" value={v} onChange={(d) => setV(d as DateRange)} />; } };
