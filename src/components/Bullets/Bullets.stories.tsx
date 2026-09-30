import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Bullets } from './Bullets';
const meta = { title: 'Componentes/Datos/Bullets', component: Bullets, args: { count: 5, active: 1 } } satisfies Meta<typeof Bullets>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Puntos: Story = { render: (a) => { const [i, setI] = useState(1); return <Bullets {...a} active={i} onChange={setI} />; } };
export const Números: Story = { args: { variant: 'numbers' } };
