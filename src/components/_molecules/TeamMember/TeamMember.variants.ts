import { sva } from '@libs/classRecipe/recipe';
import { type VariantsOf } from '@lynstack/class-recipe';

export const teamMemberVariants = sva({
  slots: ['root', 'photo', 'body', 'role'],
  base: {
    root: 'flex grow md:flex-col',
    photo:
      'relative aspect-square shrink-0 basis-30 self-start overflow-hidden border-r-retro md:aspect-4/5 md:basis-auto md:self-auto md:border-r-0 md:border-b-retro',
    body: 'flex min-w-0 grow flex-col justify-center gap-retro-3xs p-retro-s wrap-break-word',
    role: 'type-retro-body font-semibold',
  },
  variants: {
    variant: {
      primary: {
        photo: 'border-retro-ink bg-retro-accent-green',
        role: 'text-retro-ink',
      },
    },
  },
  defaultVariants: { variant: 'primary' },
});

export type TTeamMemberVariants = VariantsOf<typeof teamMemberVariants>;
