import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const inputVariants = cva({
  base: 'w-full rounded-retro-frame border-retro px-4 type-retro-body font-semibold outline-offset-3 focus-visible:outline-3',
  variants: {
    variant: {
      primary:
        'border-retro-ink bg-retro-surface text-retro-ink caret-retro-ink outline-retro-ink placeholder:text-retro-ink/55 focus-visible:bg-retro-primary data-invalid:bg-retro-error data-invalid:focus-visible:bg-retro-error',
    },
    isMultiline: {
      true: 'min-h-40 resize-y py-3.5',
      false: 'resize-none py-3',
    },
  },
  defaultVariants: { variant: 'primary', isMultiline: false },
});

export type TInputVariants = VariantsOf<typeof inputVariants>;
