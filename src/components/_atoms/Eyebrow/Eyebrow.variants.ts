import { cva } from '@libs/classRecipe/recipe';

export const eyebrowRecipe = cva({
  base: "inline-flex items-center gap-2.5 type-label before:size-3 before:bg-current before:content-['']",
  variants: { variant: { primary: 'text-ink', 'on-ink': 'text-primary' } },
  defaultVariants: { variant: 'primary' },
});
