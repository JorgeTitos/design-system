import type { Meta, StoryObj } from '@storybook/react';
import { Table, type Column } from './Table';
import { Status } from '../Badge/Badge';
import { User } from '../User/User';
import { Search } from '../Search/Search';
import { Button } from '../Button/Button';

type Row = { id: number; client: string; project: string; hours: number; status: 'Activo' | 'Pausado' | 'Cerrado' };
const data: Row[] = [
  { id: 1, client: 'Tiiz', project: 'SaaS clínicas dentales', hours: 120, status: 'Activo' },
  { id: 2, client: 'Mysore House', project: 'Web y comunidad', hours: 64, status: 'Activo' },
  { id: 3, client: 'The Hero Camp', project: 'Migración a Framer', hours: 38, status: 'Pausado' },
  { id: 4, client: 'Interno', project: 'Design system', hours: 22, status: 'Cerrado' },
];
const tone = { Activo: 'success', Pausado: 'warning', Cerrado: 'error' } as const;
const columns: Column<Row>[] = [
  { key: 'client', title: 'Cliente', sortable: true, render: (r) => <User name={r.client} size="S" /> },
  { key: 'project', title: 'Proyecto' },
  { key: 'hours', title: 'Horas', sortable: true, align: 'right' },
  { key: 'status', title: 'Estado', render: (r) => <Status type={tone[r.status]}>{r.status}</Status> },
];

const RowTable = Table<Row>;
const meta = { title: 'Componentes/Datos/Table', component: RowTable, args: { columns, data }, parameters: { layout: 'padded' } } satisfies Meta<typeof RowTable>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Seleccionable: Story = { args: { selectable: true, striped: true } };
export const ConLíneasYPequeña: Story = { args: { bordered: true, size: 'S' } };
export const FilasDesplegables: Story = { args: { renderExpanded: (r: Row) => `Información adicional sobre ${r.project}` } };
export const Vacía: Story = { args: { data: [], empty: 'No hay proyectos que coincidan con el filtro' } };
/** Composición con la barra de herramientas (Figma: Table Toolbar) a partir de componentes existentes */
export const ConBarraDeHerramientas: Story = {
  render: (a) => (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ fontSize: 18 }}>Proyectos</strong>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><div style={{ width: 240 }}><Search /></div><Button size="S" iconLeft="add-box">Añadir</Button></div>
      </div>
      <RowTable {...a} selectable />
    </div>
  ),
};
