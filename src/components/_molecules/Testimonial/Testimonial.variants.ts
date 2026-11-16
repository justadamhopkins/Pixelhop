import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const testimonialVariants = sva({
  slots: [
    'sticker',
    'body',
    'quote',
    'caption',
    'avatar',
    'author',
    'business',
  ],
  base: {
    sticker: 'absolute -top-4 right-space-s',
    body: 'flex flex-col p-space-m lg:p-space-xl',
    quote: 'mt-space-m type-quote',
    caption: 'mt-space-m flex items-center gap-space-xs type-body',
    avatar: 'size-12 shrink-0 border-3',
    author: 'flex flex-col',
    business: 'type-small',
  },
  variants: {
    variant: {
      primary: {
        quote: 'text-ink',
        caption: 'text-ink',
        avatar: 'border-ink bg-accent-pink',
        business: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTestimonialVariants = VariantsOf<typeof testimonialVariants>;
