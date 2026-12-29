import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const dialogVariants = sva({
  slots: ['backdrop', 'viewport', 'popup'],
  base: {
    backdrop:
      'fixed inset-0 z-50 transition-opacity duration-retro-slow ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0',
    viewport: 'fixed inset-0 z-50 flex items-center justify-center p-space-s',
    popup:
      'flex max-h-full w-full max-w-120 flex-col overflow-y-auto overscroll-contain rounded-retro-panel transition-[opacity,scale] duration-retro-slow ease-out outline-none data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-safe:data-[ending-style]:scale-95 motion-safe:data-[starting-style]:scale-95',
  },
  variants: {
    variant: {
      primary: {
        backdrop: 'bg-retro-scrim',
        popup: 'border-retro border-retro-ink bg-retro-surface text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TDialogVariants = VariantsOf<typeof dialogVariants>;
