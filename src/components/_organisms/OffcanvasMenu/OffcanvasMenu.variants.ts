import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const offcanvasMenuVariants = sva({
  slots: ['header', 'nav', 'footer'],
  base: {
    header: 'flex min-h-20 items-center justify-between gap-3 py-0 pr-4 pl-5',
    nav: 'flex-1',
    footer: 'flex flex-col gap-3 px-5 pt-8 pb-7',
  },
  variants: {
    variant: {
      primary: { header: 'border-b-4 border-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TOffcanvasMenuVariants = VariantsOf<typeof offcanvasMenuVariants>;
