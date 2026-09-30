import type { Meta, StoryObj } from '@storybook/react';
import { Image } from './Image';
const meta = { title: 'Componentes/Imagen/Image', component: Image, args: { alt: 'Ramo de flores', ratio: '16:9' }, decorators: [(S) => <div style={{ width: 360 }}><S /></div>] } satisfies Meta<typeof Image>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Placeholder: Story = {};
export const ConFoto: Story = { args: { src: 'https://picsum.photos/id/306/720/405', ratio: '3:2' } };
