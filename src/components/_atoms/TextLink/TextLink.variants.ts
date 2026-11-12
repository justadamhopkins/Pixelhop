import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const textLinkVariants = cva({
  base: 'inline-flex min-h-11 items-center gap-2',
  variants: { variant: { primary: 'hover:bg-primary hover:text-ink' } },
  defaultVariants: { variant: 'primary' },
});

export type TTextLinkVariants = VariantsOf<typeof textLinkVariants>;
