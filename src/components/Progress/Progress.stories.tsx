import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from './Progress';
const meta = { title: 'Componentes/Formularios/Progress', component: Progress, args: { value: 49 }, decorators: [(S) => <div style={{ width: 200 }}><S /></div>] } satisfies Meta<typeof Progress>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Línea: Story = { args: { showPercent: true } };
export const Estados: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      <Progress value={49} showPercent />
      <Progress value={100} state="completed" />
      <Progress value={30} state="error" />
      <Progress value={49} size="M" showPercent />
    </div>
  ),
};
export const Círculo: Story = {
  decorators: [(S) => <div style={{ width: 'auto' }}><S /></div>],
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <Progress type="circle" value={49} showPercent />
      <Progress type="circle" value={100} state="completed" />
      <Progress type="circle" value={60} state="error" />
      <Progress type="circle" size="M" value={69} showPercent />
    </div>
  ),
};
