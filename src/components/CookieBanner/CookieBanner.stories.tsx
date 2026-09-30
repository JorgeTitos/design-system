import type { Meta, StoryObj } from '@storybook/react';
import { CookieBanner } from './CookieBanner';
import { Link } from '../Link/Link';
const meta = { title: 'Componentes/Feedback/CookieBanner', component: CookieBanner, args: { onAccept: () => {} }, parameters: { layout: 'padded' } } satisfies Meta<typeof CookieBanner>;
export default meta;
export const Default: StoryObj<typeof meta> = { args: { children: <>Usamos cookies para guardar datos. Al seguir navegando das tu <Link size="xs" href="#">consentimiento para el tratamiento de estos archivos</Link>.</> } };
