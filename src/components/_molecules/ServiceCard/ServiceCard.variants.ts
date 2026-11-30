import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const serviceCardVariants = sva({
  slots: ['body', 'header', 'number', 'text', 'cta'],
  base: {
    body: 'flex grow flex-col gap-space-xs',
    header: 'flex items-center justify-between gap-space-xs',
    number: 'type-number',
    text: 'grow type-body',
    cta: 'inline-flex items-center gap-2 font-bold underline decoration-3 underline-offset-6',
  },
  variants: {
    variant: {
      primary: { text: 'text-ink', cta: 'text-ink' },
      accentYellow: { text: 'text-ink', cta: 'text-ink' },
      accentPink: { text: 'text-ink', cta: 'text-ink' },
      accentBlue: { text: 'text-ink', cta: 'text-ink' },
      accentGreen: { text: 'text-ink', cta: 'text-ink' },
    },
    isDecorative: { true: { cta: 'max-md:hidden' } },
  },
  defaultVariants: { variant: 'primary' },
});

export type TServiceCardVariants = VariantsOf<typeof serviceCardVariants>;
