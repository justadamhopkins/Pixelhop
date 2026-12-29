import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const buttonVariants = cva({
  base: 'inline-flex min-w-22.5 items-center justify-center rounded-retro-pill border-retro whitespace-nowrap disabled:cursor-not-allowed disabled:border-dashed aria-disabled:cursor-not-allowed aria-disabled:border-dashed motion-safe:transition-transform motion-safe:duration-retro-fast motion-safe:ease-retro-spring motion-safe:hover:scale-103 motion-safe:hover:-rotate-2 motion-safe:disabled:scale-100 motion-safe:disabled:rotate-0 motion-safe:aria-disabled:scale-100 motion-safe:aria-disabled:rotate-0',
  variants: {
    variant: {
      primary:
        'border-retro-ink bg-retro-primary text-retro-ink focus-visible:focus-ring-retro disabled:bg-transparent aria-disabled:bg-transparent',
      secondary:
        'border-retro-ink bg-transparent text-retro-ink focus-visible:focus-ring-retro',
      accentInk:
        'border-retro-ink bg-retro-ink text-retro-on-ink focus-visible:focus-ring-retro disabled:bg-transparent disabled:text-retro-ink aria-disabled:bg-transparent aria-disabled:text-retro-ink',
      onPrimary:
        'border-retro-ink bg-retro-ink text-retro-primary focus-visible:focus-ring-retro disabled:bg-transparent disabled:text-retro-ink aria-disabled:bg-transparent aria-disabled:text-retro-ink',
      accentPink:
        'border-retro-ink bg-retro-accent-pink text-retro-ink focus-visible:focus-ring-retro disabled:bg-transparent aria-disabled:bg-transparent',
      secondaryOnInk:
        'border-retro-on-ink bg-transparent text-retro-on-ink focus-visible:focus-ring-retro-on-ink',
    },
    size: {
      lg: 'gap-2.5 px-6 py-3.5 type-retro-label-m',
      md: 'gap-2.5 px-5.5 py-3 type-retro-label-m',
      sm: 'gap-2 px-5 py-2.5 type-retro-label-s',
    },
  },
  defaultVariants: { variant: 'primary', size: 'lg' },
});

export type TButtonVariants = VariantsOf<typeof buttonVariants>;
