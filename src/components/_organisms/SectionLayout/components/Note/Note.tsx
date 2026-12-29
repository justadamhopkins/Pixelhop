import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TNoteVariants, noteVariants } from './Note.variants';

export interface ISectionLayoutNoteProps
  extends
    TNoteVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'p'>, 'children'>> {}

export const Note = ({ variant, children }: ISectionLayoutNoteProps) => (
  <p className={noteVariants({ variant })}>{children}</p>
);
