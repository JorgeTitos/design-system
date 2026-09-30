import type { Meta, StoryObj } from '@storybook/react';
import { Timeline } from './Timeline';
const meta = { title: 'Componentes/Datos/Timeline', component: Timeline, args: { current: 1, items: [{ date: '15 jul 2026', title: 'Inicio del proyecto' }, { date: '28 sep 2026', title: 'Tokens en GitHub', description: 'Sincronizados desde Figma' }, { date: 'Oct 2026', title: 'Componentes en código' }] } } satisfies Meta<typeof Timeline>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
