import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from './Textarea';
const meta = { title: 'Componentes/Formularios/Textarea', component: Textarea, args: { label: 'Comentario', placeholder: 'Escribe aquí…' }, decorators: [(S) => <div style={{ width: 280 }}><S /></div>] } satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const ConContador: Story = { args: { showCount: true, maxLength: 200 } };
export const Error: Story = { args: { error: 'Este campo es obligatorio' } };
