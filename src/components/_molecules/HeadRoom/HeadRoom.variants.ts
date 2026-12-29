import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const headRoomVariants = cva({
  base: 'sticky top-0 z-40 data-[hidden]:-translate-y-full motion-safe:transition-[translate] motion-safe:duration-retro-slow motion-safe:ease-out',
  variants: {
    variant: {
      primary: 'bg-retro-surface',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THeadRoomVariants = VariantsOf<typeof headRoomVariants>;
