import type { Meta, StoryObj } from '@storybook/react';
import { Comment, ReplyField } from './Comment';
const meta = { title: 'Componentes/Datos/Comment', component: Comment, args: { author: 'Laura Gómez', time: 'hace 5 min', likes: 12, onReply: () => {}, onShare: () => {}, children: 'El nuevo flujo de reservas es mucho más claro. Me ha costado la mitad de tiempo encontrar hueco.' }, decorators: [(S) => <div style={{ width: 640 }}><S /></div>] } satisfies Meta<typeof Comment>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ConValoración: Story = { args: { rating: 3.5 } };
export const CajaDeRespuesta: Story = { render: () => <ReplyField author="Jorge Titos" onSubmit={() => {}} /> };
