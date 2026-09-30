import type { Preview } from '@storybook/react';
import '../src/styles/global.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
    options: { storySort: { order: ['Introducción', 'Foundations', 'Componentes'] } },
  },
  tags: ['autodocs'],
};
export default preview;
