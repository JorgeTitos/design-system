import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';
const meta = { title: 'Componentes/Imagen/Avatar', component: Avatar } satisfies Meta<typeof Avatar>;
export default meta;
export const Variantes: StoryObj<typeof meta> = {
  render: () => <div style={{ display: 'flex', gap: 16 }}><Avatar /><Avatar name="Jorge Titos" /><Avatar name="Ana" src="https://i.pravatar.cc/80?img=5" size={48} /></div>,
};
