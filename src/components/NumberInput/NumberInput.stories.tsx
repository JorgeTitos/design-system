import type { Meta, StoryObj } from '@storybook/react';
import { NumberInput } from './NumberInput';
const meta = { title: 'Componentes/Formularios/NumberInput', component: NumberInput, args: { label: 'Cantidad', min: 0, max: 10 } } satisfies Meta<typeof NumberInput>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Deshabilitado: StoryObj<typeof meta> = { args: { disabled: true } };
