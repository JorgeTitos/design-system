import type { Meta, StoryObj } from '@storybook/react';
import { Loader } from './Loader';
const meta = { title: 'Componentes/Feedback/Loader', component: Loader } satisfies Meta<typeof Loader>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Pequeño: StoryObj<typeof meta> = { args: { size: 20 } };
