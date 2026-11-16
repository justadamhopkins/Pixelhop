import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const heroVariants = sva({
  slots: ['body', 'heading'],
  base: {
    body: 'flex flex-col gap-space-l md:gap-space-xl',
    heading: 'flex flex-col items-start gap-space-m',
  },
  variants: { variant: { primary: {} } },
  defaultVariants: { variant: 'primary' },
});

export type THeroVariants = VariantsOf<typeof heroVariants>;
