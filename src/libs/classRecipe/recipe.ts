import { createRecipes } from '@lynstack/class-recipe';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h2', 'h3', 'body-lg', 'body', 'small'],
      spacing: [
        '3xs',
        '2xs',
        'xs',
        's',
        'm',
        'l',
        'xl',
        '2xl',
        '3xl',
        '2xl-3xl',
        's-xl',
      ],
      shadow: ['xs', 'sm', 'md', 'lg'],
      tracking: ['label', 'tag'],
      font: ['heading', 'body'],
      container: ['site', 'content'],
    },
  },
});

export const { cx, cva, sva } = createRecipes({ join: twMerge });
