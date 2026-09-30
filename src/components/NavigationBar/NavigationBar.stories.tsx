import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { NavigationBar } from './NavigationBar';
import { Logo } from '../Logo/Logo';
const items = [
  { id: 'dash', label: 'Inicio', icon: 'grid' as const },
  { id: 'proj', label: 'Proyectos', icon: 'storage' as const, children: [{ id: 'p1', label: 'Activos' }, { id: 'p2', label: 'Archivados' }] },
  { id: 'msg', label: 'Mensajes', icon: 'email' as const, badge: 12 },
  { id: 'set', label: 'Ajustes', icon: 'settings' as const },
];
const meta = { title: 'Componentes/Navegación/NavigationBar', component: NavigationBar, args: { items, activeId: 'dash' }, parameters: { layout: 'fullscreen' }, decorators: [(S) => <div style={{ height: 520, display: 'flex' }}><S /></div>] } satisfies Meta<typeof NavigationBar>;
export default meta;
type Story = StoryObj<typeof meta>;
const Demo = (p: { theme?: 'light' | 'dark' }) => { const [f, setF] = useState(false); const [a, setA] = useState('dash'); return <NavigationBar items={items} activeId={a} onNavigate={setA} folded={f} onToggleFold={() => setF(!f)} header={<Logo size="S" />} theme={p.theme} />; };
export const Claro: Story = { render: () => <Demo /> };
export const Oscuro: Story = { render: () => <div style={{ color: 'var(--color-text-on-brand)', display: 'flex' }}><Demo theme="dark" /></div> };
