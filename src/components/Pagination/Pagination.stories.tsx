import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';
const meta = { title: 'Componentes/Navegación/Pagination', component: Pagination, args: { page: 8, total: 1800, onChange: () => {} } } satisfies Meta<typeof Pagination>;
export default meta;
export const Interactiva: StoryObj<typeof meta> = { render: (a) => { const [p, setP] = useState(a.page); return <Pagination {...a} page={p} onChange={setP} />; } };
export const PocasPáginas: StoryObj<typeof meta> = { args: { page: 1, total: 5 } };
