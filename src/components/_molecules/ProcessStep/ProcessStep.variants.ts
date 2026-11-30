import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const processStepVariants = sva({
  slots: ['body', 'number', 'text', 'detail'],
  base: {
    body: 'flex flex-col items-start gap-space-xs',
    number: 'type-number',
    text: 'type-body',
    detail: 'self-stretch border-t-2 pt-space-xs type-small',
  },
  variants: {
    variant: {
      primary: {
        number: 'text-ink',
        text: 'text-ink',
        detail: 'border-ink text-ink',
      },
      accentYellow: {
        number: 'text-ink',
        text: 'text-ink',
        detail: 'border-ink text-ink',
      },
      accentInk: {
        number: 'text-ink',
        text: 'text-surface',
        detail: 'border-surface text-surface',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TProcessStepVariants = VariantsOf<typeof processStepVariants>;
