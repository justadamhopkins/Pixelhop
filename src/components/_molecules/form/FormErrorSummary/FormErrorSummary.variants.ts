import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const formErrorSummaryVariants = sva({
  slots: ['root', 'count', 'title', 'list', 'item'],
  base: {
    root: 'relative flex flex-col gap-retro-s rounded-retro-card border-retro px-retro-s pt-retro-m pb-retro-s',
    count:
      'absolute -top-5 -right-2.5 grid aspect-square min-w-17 rotate-10 place-items-center rounded-retro-round border-retro p-3 font-retro-display text-[2rem] leading-none font-black',
    title: 'pr-16 type-retro-body-xl text-balance wrap-break-word',
    list: 'flex flex-wrap gap-retro-2xs',
    item: 'inline-flex min-h-11 items-center rounded-retro-card border-retro px-3.5 py-2 text-left type-retro-small font-bold wrap-anywhere',
  },
  variants: {
    variant: {
      primary: {
        root: 'border-retro-ink bg-retro-error text-retro-ink',
        count: 'border-retro-ink bg-retro-accent-yellow text-retro-ink',
        item: 'border-retro-ink bg-retro-surface text-retro-ink hover:bg-retro-accent-yellow focus-visible:focus-ring-retro',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TFormErrorSummaryVariants = VariantsOf<
  typeof formErrorSummaryVariants
>;
