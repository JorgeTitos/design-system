import type { Meta, StoryObj } from '@storybook/react';
import { Empty } from './Empty';
import { Button } from '../Button/Button';
const meta = { title: 'Componentes/Datos/Empty', component: Empty } satisfies Meta<typeof Empty>;
export default meta;
type Story = StoryObj<typeof meta>;
export const SoloIcono: Story = {};
export const ConTexto: Story = { args: { description: 'Todavía no tienes proyectos.' } };
export const ConAcción: Story = { args: { description: 'Todavía no tienes proyectos.', action: <Button size="S" iconLeft="add-box">Crear proyecto</Button> } };
