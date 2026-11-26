import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileItemVariants = sva({
  slots: ['link', 'number', 'title'],
  base: {
    link: 'flex min-w-0 grow flex-col justify-between gap-space-m px-space-s py-space-l transition focus-visible:relative focus-visible:z-10 motion-safe:hover:-translate-y-0.5',
    number: 'type-small font-bold',
    title: 'type-tile wrap-break-word hyphens-auto',
  },
  variants: {
    variant: {
      primary: { link: 'bg-primary text-ink' },
      secondary: { link: 'bg-surface text-ink' },
      accentBlue: { link: 'bg-accent-blue text-ink' },
      accentPink: { link: 'bg-accent-pink text-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileItemVariants = VariantsOf<typeof tileItemVariants>;
