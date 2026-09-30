import type { Meta, StoryObj } from '@storybook/react';
import { FileDrop, FileItem } from './Upload';
const meta = { title: 'Componentes/Formularios/Upload', component: FileDrop, args: { hint: 'Tamaño máximo 10 MB' }, decorators: [(S) => <div style={{ width: 480 }}><S /></div>] } satisfies Meta<typeof FileDrop>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Archivo: Story = {};
export const Imagen: Story = { args: { type: 'image', hint: 'Formatos: PNG, JPG. Hasta 10 MB' } };
export const Error: Story = { args: { error: 'El archivo supera los 10 MB' } };
export const ListaDeArchivos: Story = {
  render: () => (
    <div>
      <FileItem name="Propuesta.docx" progress={70} onRemove={() => {}} />
      <FileItem name="Contrato.pdf" success onRemove={() => {}} />
      <FileItem name="Briefing.pdf" onRemove={() => {}} />
    </div>
  ),
};
