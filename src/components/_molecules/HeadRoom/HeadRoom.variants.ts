import { cva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const headRoomVariants = cva({
  base: 'sticky top-0 z-40 transition-transform duration-250 ease-out data-[hidden]:-translate-y-full motion-reduce:transition-none',
  variants: {
    variant: {
      primary: 'border-b-4 border-ink bg-surface',
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type THeadRoomVariants = VariantsOf<typeof headRoomVariants>;
