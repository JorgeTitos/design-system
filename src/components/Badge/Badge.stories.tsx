import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Status } from './Badge';
import { Icon } from '../../icons/Icon';
const meta = { title: 'Componentes/Datos/Badge', component: Badge } satisfies Meta<typeof Badge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Variantes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {([undefined, 9, 99, 1200] as const).map((n, i) => (
        <div key={i} style={{ display: 'flex', gap: 16 }}>
          {(['error', 'warning', 'success', 'processing'] as const).map((t) => <Badge key={t} type={t} count={n} />)}
        </div>
      ))}
    </div>
  ),
};
export const SobreIcono: Story = { render: () => <Badge count={3} outlined><Icon name="notification" /></Badge> };
export const Estado: Story = { render: () => <div style={{ display: 'grid', gap: 8 }}><Status type="success">Activo</Status><Status type="warning">Pendiente</Status><Status type="error">Cancelado</Status></div> };
