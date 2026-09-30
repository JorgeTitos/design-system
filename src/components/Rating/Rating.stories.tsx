import type { Meta, StoryObj } from '@storybook/react';
import { Rating } from './Rating';
const meta = { title: 'Componentes/Formularios/Rating', component: Rating } satisfies Meta<typeof Rating>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Interactivo: Story = { args: { defaultValue: 3 } };
export const SoloLectura: Story = { args: { value: 3.5, readOnly: true } };
export const TresEstrellas: Story = { args: { value: 2, max: 3, readOnly: true } };
