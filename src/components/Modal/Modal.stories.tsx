import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';
import { Icon } from '../../icons/Icon';
const meta = { title: 'Componentes/Feedback/Modal', component: Modal, args: { open: false, onClose: () => {}, title: '¿Eliminar el proyecto?' } } satisfies Meta<typeof Modal>;
export default meta;
type Story = StoryObj<typeof meta>;
export const UnBotón: Story = {
  render: (a) => { const [o, setO] = useState(true); return <><Button onClick={() => setO(true)}>Abrir modal</Button><Modal {...a} open={o} onClose={() => setO(false)} title="¡Bienvenido!" actions={<Button variant="secondary" size="L" onClick={() => setO(false)}>Empezar</Button>}>Tu cuenta está lista.</Modal></>; },
};
export const DosBotonesConIlustración: Story = {
  render: (a) => { const [o, setO] = useState(true); return <><Button onClick={() => setO(true)}>Abrir modal</Button><Modal {...a} open={o} onClose={() => setO(false)} illustration={<Icon name="email" size={64} />} actions={<><Button variant="secondary" size="L" onClick={() => setO(false)}>Cancelar</Button><Button size="L" onClick={() => setO(false)}>Eliminar</Button></>}>Esta acción no se puede deshacer.</Modal></>; },
};
