import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { FilterBar, type Density } from './FilterBar';
import { Select } from '../Select/Select';
const meta = { title: 'Componentes/Datos/FilterBar', component: FilterBar, parameters: { layout: 'padded' } } satisfies Meta<typeof FilterBar>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: () => {
    const [d, setD] = useState<Density>('M');
    const [f, setF] = useState([{ id: 'a', label: 'Estado: Activo' }, { id: 'b', label: 'Cliente: Clínica Norte' }]);
    return (
      <FilterBar density={d} onDensityChange={setD} result="24 resultados" active={f} onRemove={(id) => setF(f.filter((x) => x.id !== id))} onClearAll={() => setF([])}
        controls={<><div style={{ width: 180 }}><Select size="S" placeholder="Ordenar por" options={[{ value: 'fecha', label: 'Fecha' }, { value: 'nombre', label: 'Nombre' }]} /></div><div style={{ width: 180 }}><Select size="S" placeholder="Estado" multiple options={[{ value: 'a', label: 'Activo' }, { value: 'p', label: 'Pausado' }]} /></div></>} />
    );
  },
};
