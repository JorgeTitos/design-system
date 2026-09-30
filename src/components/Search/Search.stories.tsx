import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Search } from './Search';
const all = ['Botones', 'Bordes', 'Badges', 'Breadcrumbs', 'Calendario'];
const meta = { title: 'Componentes/Formularios/Search', component: Search, decorators: [(S) => <div style={{ width: 280, minHeight: 240 }}><S /></div>] } satisfies Meta<typeof Search>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const ConResultados: StoryObj<typeof meta> = {
  render: () => {
    const [r, setR] = useState<string[]>([]);
    return <Search results={r} onSearch={(q) => setR(all.filter((x) => x.toLowerCase().includes(q.toLowerCase())))} />;
  },
};
