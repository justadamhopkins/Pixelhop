import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const dialogVariants = sva({
  slots: ['backdrop', 'popup'],
  base: {
    backdrop:
      'fixed inset-0 z-50 transition-opacity duration-retro-slow ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0',
    popup:
      'fixed z-50 flex flex-col overflow-y-auto outline-none motion-safe:transition-[translate] motion-safe:duration-retro-slow motion-safe:ease-out',
  },
  variants: {
    side: {
      right: {
        popup:
          'inset-y-0 right-0 w-4/5 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full',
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

export type TDialogVariants = VariantsOf<typeof dialogVariants>;
