import type { Meta, StoryObj } from '@storybook/react';
import { Tag } from './Tag';
const meta = { title: 'Componentes/Datos/Tag', component: Tag, args: { children: 'Diseño' } } satisfies Meta<typeof Tag>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'start' }}>
      {(['S', 'M', 'L'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', gap: 12 }}>
          <Tag size={size}>Tag</Tag>
          <Tag size={size} icon="check">Tag</Tag>
          <Tag size={size} onRemove={() => {}}>Tag</Tag>
          <Tag size={size} icon="check" onRemove={() => {}}>Tag</Tag>
        </div>
      ))}
    </div>
  ),
};
