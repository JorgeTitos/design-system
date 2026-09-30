import type { Meta, StoryObj } from '@storybook/react';
import { BackToTop } from './BackToTop';
const meta = { title: 'Componentes/Básicos/BackToTop', component: BackToTop, args: { alwaysVisible: true } } satisfies Meta<typeof BackToTop>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
