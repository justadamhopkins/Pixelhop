import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const formErrorSummaryVariants = sva({
  slots: ['root', 'list', 'item'],
  base: {
    root: 'flex flex-col gap-2.5 rounded-retro-card border-retro px-6 py-5',
    list: 'flex list-disc flex-col gap-1 pl-5 font-bold',
    item: 'text-left wrap-anywhere underline',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-error text-retro-ink',
        item: 'text-retro-ink focus-visible:focus-ring-retro',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFormErrorSummaryVariants = VariantsOf<
  typeof formErrorSummaryVariants
>;
