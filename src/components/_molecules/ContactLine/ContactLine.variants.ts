import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const contactLineVariants = cva({
  base: 'type-retro-small font-semibold wrap-anywhere',
  variants: {
    variant: { primary: 'text-retro-ink' },
  },
  defaultVariants: { variant: 'primary' },
});

export type TContactLineVariants = VariantsOf<typeof contactLineVariants>;
