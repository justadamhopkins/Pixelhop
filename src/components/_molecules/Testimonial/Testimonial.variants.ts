import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const testimonialVariants = sva({
  slots: ['root', 'mark', 'body', 'sticker', 'quote', 'caption'],
  base: {
    root: 'grid grow sm:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]',
    mark: 'grid place-items-start rounded-t-retro-panel-inner border-b-retro p-retro-l sm:place-items-center sm:rounded-none sm:rounded-l-retro-panel-inner sm:border-r-retro sm:border-b-0 sm:p-retro-2xl',
    body: 'relative flex flex-col justify-center gap-retro-l p-retro-xl lg:p-retro-3xl',
    sticker: 'absolute -top-5.5 right-retro-l',
    quote: 'type-retro-body-xl',
    caption: 'type-retro-small',
  },
  variants: {
    variant: {
      primary: {
        mark: 'border-retro-ink bg-retro-primary text-retro-ink',
        quote: 'text-retro-ink',
        caption: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTestimonialVariants = VariantsOf<typeof testimonialVariants>;
