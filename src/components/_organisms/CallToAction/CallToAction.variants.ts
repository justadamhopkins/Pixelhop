import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const callToActionVariants = sva({
  slots: ['actions'],
  base: { actions: 'flex flex-col gap-space-s' },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type TCallToActionVariants = VariantsOf<typeof callToActionVariants>;
