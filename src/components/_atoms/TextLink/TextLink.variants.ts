import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const textLinkVariants = cva({
  base: 'inline-flex items-center gap-2 wrap-anywhere underline decoration-3 underline-offset-5 transition-colors duration-retro-fast',
  variants: {
    variant: {
      primary:
        'text-retro-ink hover:bg-retro-primary focus-visible:focus-ring-retro',
      onInk:
        'text-retro-on-ink hover:bg-retro-primary hover:text-retro-ink focus-visible:focus-ring-retro-on-ink',
    },
    size: {
      md: 'type-retro-body font-bold',
      sm: 'type-retro-label-s',
    },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TTextLinkVariants = VariantsOf<typeof textLinkVariants>;
