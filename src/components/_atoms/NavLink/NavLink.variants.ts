import { cva } from '@libs/classRecipe/recipe';

export const navLinkRecipe = cva({
  base: 'no-underline hover:bg-primary',
  variants: {
    variant: {
      primary:
        'inline-flex min-h-11 items-center border-3 border-transparent px-3 font-body text-body font-bold aria-[current=page]:border-ink aria-[current=page]:bg-primary',
      large: 'block border-b-3 border-ink py-3 type-h3 last:border-b-0',
    },
  },
  defaultVariants: { variant: 'primary' },
});
