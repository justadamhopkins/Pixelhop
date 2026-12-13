import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileItemVariants = sva({
  slots: ['link', 'number', 'title'],
  base: {
    link: 'flex min-w-0 grow flex-col justify-between gap-retro-m px-retro-s py-retro-l transition focus-visible:relative focus-visible:z-10 motion-safe:hover:-translate-y-0.5',
    number: 'type-retro-small font-bold',
    title: 'type-retro-title-l wrap-break-word hyphens-auto',
  },
  variants: {
    variant: {
      primary: { link: 'bg-retro-primary text-retro-ink' },
      secondary: { link: 'bg-retro-surface text-retro-ink' },
      accentBlue: { link: 'bg-retro-accent-blue text-retro-ink' },
      accentPink: { link: 'bg-retro-accent-pink text-retro-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileItemVariants = VariantsOf<typeof tileItemVariants>;
