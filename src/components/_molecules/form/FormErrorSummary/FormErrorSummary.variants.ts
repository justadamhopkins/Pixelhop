import { type VariantsOf } from '@lynstack/class-recipe';

import { sva } from '@libs/classRecipe/recipe';

export const formErrorSummaryVariants = sva({
  slots: ['root', 'title', 'list', 'item'],
  base: {
    root: 'flex flex-col gap-retro-s rounded-retro-card border-retro px-retro-s pt-retro-m pb-retro-s',
    title: 'type-retro-body-xl text-balance wrap-break-word',
    list: 'flex flex-wrap gap-retro-2xs',
    item: 'inline-flex min-h-11 items-center rounded-retro-card border-retro px-3.5 py-2 text-left type-retro-small font-bold wrap-anywhere',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-error text-retro-ink',
        item: 'border-retro-ink bg-retro-surface text-retro-ink hover:bg-retro-accent-yellow focus-visible:focus-ring-retro',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFormErrorSummaryVariants = VariantsOf<
  typeof formErrorSummaryVariants
>;
