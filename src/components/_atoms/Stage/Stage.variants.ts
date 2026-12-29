import { type VariantsOf } from '@lynstack/class-recipe';

import { cva } from '@libs/classRecipe/recipe';

export const stageVariants = cva({
  base: 'relative rounded-retro-panel border-retro border-retro-ink',
  variants: {
    variant: {
      accentGreen: 'bg-retro-accent-green',
      accentBlue: 'bg-retro-accent-blue',
    },
    hasDots: {
      true: 'grid aspect-square place-items-center overflow-hidden bg-[radial-gradient(var(--color-retro-ink)_1.5px,transparent_1.5px)] bg-size-[24px_24px] bg-position-[12px_12px] min-[30rem]:max-lg:aspect-auto min-[30rem]:max-lg:*:w-60',
      false: '',
    },
  },
  defaultVariants: { variant: 'accentGreen', hasDots: false },
});

export type TStageVariants = VariantsOf<typeof stageVariants>;
