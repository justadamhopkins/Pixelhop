import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceCardVariants = sva({
  slots: ['body', 'header', 'number', 'text', 'cta'],
  base: {
    body: 'flex grow flex-col gap-space-xs',
    header: 'flex items-center justify-between gap-space-xs',
    number: 'font-heading text-body',
    text: 'grow type-body',
    cta: 'inline-flex items-center gap-2 font-bold underline decoration-3 underline-offset-6 max-md:hidden',
  },
  variants: {
    variant: { primary: { text: 'text-ink', cta: 'text-ink' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TServiceCardVariants = VariantsOf<typeof serviceCardVariants>;
