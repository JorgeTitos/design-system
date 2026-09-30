import type { Meta, StoryObj } from '@storybook/react';
import { Logo } from './Logo';
const meta = { title: 'Componentes/Imagen/Logo', component: Logo } satisfies Meta<typeof Logo>;
export default meta;
export const Tamaños: StoryObj<typeof meta> = { render: () => <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Logo size="L" /><Logo size="M" /><Logo size="S" /></div> };
export const SobreOscuro: StoryObj<typeof meta> = { render: () => <div style={{ background: 'var(--color-text-primary)', color: 'var(--color-text-on-brand)', padding: 24 }}><Logo /></div> };
