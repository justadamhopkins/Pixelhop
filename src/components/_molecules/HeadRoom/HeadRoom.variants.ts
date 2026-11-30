import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const headRoomVariants = cva({
  base: 'sticky top-0 z-40 data-[hidden]:-translate-y-full motion-safe:transition-[translate] motion-safe:duration-250 motion-safe:ease-out',
  variants: {
    variant: {
      primary: 'border-b-3 border-ink bg-surface',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THeadRoomVariants = VariantsOf<typeof headRoomVariants>;
