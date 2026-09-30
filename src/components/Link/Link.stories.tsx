import type { Meta, StoryObj } from '@storybook/react';
import { Link } from './Link';

const meta = { title: 'Componentes/Básicos/Link', component: Link, args: { children: 'Link in text', href: '#' } } satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Tamaños: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'baseline' }}>
      {(['l', 'm', 'm-bold', 's', 'xs'] as const).map((s) => <Link key={s} size={s} href="#">Link in text</Link>)}
    </div>
  ),
};
