import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const drawerVariants = sva({
  slots: ['backdrop', 'viewport', 'popup'],
  base: {
    backdrop:
      'fixed inset-0 z-50 drawer-swipe-fade transition-opacity duration-retro-slow ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 data-[swiping]:duration-0',
    viewport: 'fixed inset-0 z-50 flex',
    popup:
      'flex drawer-swipe-x flex-col overflow-y-auto overscroll-contain outline-none motion-safe:transition-[translate,transform] motion-safe:duration-retro-slow motion-safe:ease-out',
  },
  variants: {
    side: {
      right: {
        viewport: 'justify-end',
        popup:
          'h-full w-4/5 max-w-80 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full',
      },
    },
    variant: {
      primary: {
        backdrop: 'bg-retro-scrim',
        popup: 'border-l-retro border-retro-ink bg-retro-surface',
      },
    },
  },
  defaultVariants: { side: 'right', variant: 'primary' },
});

export type TDrawerVariants = VariantsOf<typeof drawerVariants>;
