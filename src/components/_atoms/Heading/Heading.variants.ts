import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const headingVariants = cva({
  base: 'text-balance wrap-break-word',
  variants: {
    variant: { primary: 'text-retro-ink', onInk: 'text-retro-on-ink' },
    size: {
      displayXl: 'type-retro-display-xl',
      displayL: 'type-retro-display-l',
      displayM: 'type-retro-display-m',
      displayS: 'type-retro-display-s',
      titleL: 'type-retro-title-l',
      titleM: 'type-retro-title-m',
      titleS: 'type-retro-title-s',
    },
  },
  defaultVariants: { variant: 'primary', size: 'titleL' },
});

export type THeadingVariants = VariantsOf<typeof headingVariants>;
