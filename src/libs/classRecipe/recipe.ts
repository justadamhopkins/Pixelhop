import { createRecipes } from '@lynstack/class-recipe';
import { extendTailwindMerge } from 'tailwind-merge';

const retroBorderWidths = ['retro', 'retro-fine'];

const twMerge = extendTailwindMerge<'text-stroke'>({
  extend: {
    classGroups: {
      'border-w': [{ border: retroBorderWidths }],
      'border-w-x': [{ 'border-x': retroBorderWidths }],
      'divide-x': [{ 'divide-x': retroBorderWidths }],
      'divide-y': [{ 'divide-y': retroBorderWidths }],
      'border-w-y': [{ 'border-y': retroBorderWidths }],
      'border-w-t': [{ 'border-t': retroBorderWidths }],
      'border-w-r': [{ 'border-r': retroBorderWidths }],
      'border-w-b': [{ 'border-b': retroBorderWidths }],
      'border-w-l': [{ 'border-l': retroBorderWidths }],
      'text-stroke': [{ 'text-stroke': [() => true] }],
    },
    theme: {
      text: [
        'display',
        'h2',
        'h3',
        'body-lg',
        'body',
        'small',
        'retro-display-xl',
        'retro-display-fill',
        'retro-display-fill-long',
        'retro-display-l',
        'retro-display-m',
        'retro-display-s',
        'retro-title-l',
        'retro-title-m',
        'retro-title-s',
        'retro-body-xl',
        'retro-body-l',
        'retro-body',
        'retro-small',
        'retro-label-m',
        'retro-label-s',
        'retro-tag',
        'reel-lg',
        'reel-md',
        'reel-sm',
        'tile',
      ],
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
