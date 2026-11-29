import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const textLinkVariants = cva({
  base: 'inline-flex items-center gap-2 px-1 py-2.5 font-bold underline decoration-3 underline-offset-6 transition-colors',
  variants: { variant: { primary: 'hover:bg-primary hover:text-ink' } },
  defaultVariants: { variant: 'primary' },
});

export type TTextLinkVariants = VariantsOf<typeof textLinkVariants>;
