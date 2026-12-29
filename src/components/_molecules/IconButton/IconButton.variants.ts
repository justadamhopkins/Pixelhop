import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const iconButtonVariants = cva({
  base: 'inline-flex aspect-square min-w-7.5 shrink-0 items-center justify-center rounded-retro-round border-retro text-[1.25rem] leading-none focus-visible:focus-ring-retro motion-safe:transition-transform motion-safe:duration-retro-fast motion-safe:ease-retro-spring motion-safe:hover:scale-103 motion-safe:hover:-rotate-2',
  variants: {
    variant: {
      primary: 'border-retro-ink bg-retro-primary text-retro-ink',
      secondary: 'border-retro-ink bg-retro-surface text-retro-ink',
    },
    size: { md: 'p-2.25', lg: 'p-3.25' },
  },
  defaultVariants: { variant: 'primary', size: 'md' },
});

export type TIconButtonVariants = VariantsOf<typeof iconButtonVariants>;
