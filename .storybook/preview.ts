import { type Preview } from '@storybook/nextjs-vite';

import { FONT_ARCHIVO_BLACK, FONT_SPACE_GROTESK } from '../src/styles/fonts';

import '../src/styles/index.css';

document.documentElement.classList.add(
  FONT_ARCHIVO_BLACK.variable,
  FONT_SPACE_GROTESK.variable,
);

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
