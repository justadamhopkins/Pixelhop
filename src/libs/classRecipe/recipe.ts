import { createRecipes } from '@lynstack/class-recipe';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'h2', 'h3', 'body-lg', 'body', 'small'],
      spacing: [
        'space-3xs',
        'space-2xs',
        'space-xs',
        'space-s',
        'space-m',
        'space-l',
        'space-xl',
        'space-2xl',
        'space-3xl',
        'space-2xl-3xl',
        'space-s-xl',
      ],
      shadow: ['xs', 'sm', 'md', 'lg', 'divider'],
      tracking: ['label', 'tag'],
      font: ['heading', 'body'],
      container: ['site', 'content'],
    },
  },
});

export const { cx, cva, sva } = createRecipes({ join: twMerge });
