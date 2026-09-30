import type { Meta, StoryObj } from '@storybook/react';
import { User } from './User';
const meta = { title: 'Componentes/Datos/User', component: User, args: { name: 'Jorge Titos' } } satisfies Meta<typeof User>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ConInfo: Story = { args: { info: 'Product designer' } };
export const Pequeño: Story = { args: { size: 'S' } };
