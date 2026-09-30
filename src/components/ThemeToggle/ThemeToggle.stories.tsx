import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ThemeToggle } from './ThemeToggle';
const meta = { title: 'Componentes/Navegación/ThemeToggle', component: ThemeToggle, args: { dark: false, onChange: () => {} } } satisfies Meta<typeof ThemeToggle>;
export default meta;
export const Default: StoryObj<typeof meta> = { render: () => { const [d, setD] = useState(false); return <ThemeToggle dark={d} onChange={setD} />; } };
