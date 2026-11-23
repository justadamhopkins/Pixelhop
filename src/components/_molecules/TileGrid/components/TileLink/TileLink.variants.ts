import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const tileLinkVariants = sva({
  slots: ['root', 'number', 'title'],
  base: {
    root: 'flex grow flex-col justify-between gap-space-m px-space-s py-space-l transition hover:-translate-y-0.5 focus-visible:relative focus-visible:z-10 motion-reduce:transform-none',
    number: 'type-small font-bold',
    title: 'font-heading text-body-lg leading-[1.05] uppercase',
  },
  variants: {
    variant: {
      primary: { root: 'bg-primary text-ink' },
      secondary: { root: 'bg-surface text-ink' },
      accentBlue: { root: 'bg-accent-blue text-ink' },
      accentPink: { root: 'bg-accent-pink text-ink' },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTileLinkVariants = VariantsOf<typeof tileLinkVariants>;
