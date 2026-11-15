import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const siteLogoVariants = cva({
  base: 'inline-flex no-underline',
  variants: {
    variant: { primary: 'text-ink', onInk: 'text-surface' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TSiteLogoVariants = VariantsOf<typeof siteLogoVariants>;
