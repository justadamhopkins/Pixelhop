import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const dialogVariants = sva({
  slots: ['backdrop', 'popup'],
  base: {
    backdrop:
      'fixed inset-0 z-50 transition-opacity duration-280 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none',
    popup:
      'fixed z-50 flex flex-col overflow-y-auto transition-[translate] duration-280 ease-out outline-none motion-reduce:transition-none',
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
        backdrop: 'bg-surface/78 backdrop-blur-[2px]',
        popup:
          'border-l-4 border-ink bg-surface shadow-[-10px_0_0_var(--color-ink)]',
      },
    },
  },
  defaultVariants: { side: 'right', variant: 'primary' },
});

export type TDialogVariants = VariantsOf<typeof dialogVariants>;
