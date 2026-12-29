import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { type TIntroVariants, introVariants } from './Intro.variants';

export interface ISectionLayoutIntroProps
  extends
    TIntroVariants,
    TWithoutClassName<Pick<ComponentPropsWithoutRef<'p'>, 'children'>> {}

export const Intro = ({
  variant,
  size,
  children,
}: ISectionLayoutIntroProps) => (
  <p className={introVariants({ variant, size })}>{children}</p>
);
