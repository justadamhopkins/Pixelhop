import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const testimonialVariants = sva({
  slots: ['sticker', 'quote', 'caption', 'business'],
  base: {
    sticker: 'absolute -top-4 right-space-s',
    quote: 'mt-space-m font-body text-h3 leading-tight font-bold',
    caption: 'mt-space-m flex flex-col type-body',
    business: 'type-small',
  },
  variants: {
    variant: {
      primary: { quote: 'text-ink', caption: 'text-ink', business: 'text-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTestimonialVariants = VariantsOf<typeof testimonialVariants>;
