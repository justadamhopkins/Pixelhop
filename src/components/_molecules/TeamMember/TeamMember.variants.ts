import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const teamMemberVariants = sva({
  slots: ['root', 'photo', 'body', 'role'],
  base: {
    root: 'flex grow md:flex-col',
    photo:
      'relative aspect-square shrink-0 basis-30 self-start overflow-hidden md:aspect-4/5 md:basis-auto md:self-auto',
    body: 'flex min-w-0 grow flex-col justify-center gap-1.5 px-5.5 py-5 wrap-break-word',
    role: 'type-body font-medium',
  },
  variants: {
    variant: {
      primary: {
        photo:
          'bg-accent-green shadow-[0_3px_0_var(--color-ink),3px_0_0_var(--color-ink)]',
        role: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTeamMemberVariants = VariantsOf<typeof teamMemberVariants>;
