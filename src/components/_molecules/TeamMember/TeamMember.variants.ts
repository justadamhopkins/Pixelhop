import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const teamMemberVariants = sva({
  slots: ['root', 'photo', 'body', 'role'],
  base: {
    root: 'flex grow md:flex-col',
    photo:
      'relative aspect-square shrink-0 basis-30 self-start overflow-hidden border-r-3 md:aspect-4/5 md:basis-auto md:self-auto md:border-r-0 md:border-b-3',
    body: 'flex min-w-0 grow flex-col justify-center gap-space-3xs p-space-s wrap-break-word',
    role: 'type-body font-medium',
  },
  variants: {
    variant: {
      primary: {
        photo: 'border-ink bg-accent-green',
        role: 'text-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTeamMemberVariants = VariantsOf<typeof teamMemberVariants>;
