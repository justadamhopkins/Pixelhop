import { type ComponentPropsWithoutRef } from 'react';

import { Eyebrow as EyebrowAtom, type TEyebrowVariants } from '@atoms/Eyebrow';
import { type TWithoutClassName } from '@typings/utils';

export interface ISectionLayoutEyebrowProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'p'>, 'children'>
> {
  variant?: TEyebrowVariants['variant'];
}

export const Eyebrow = ({
  variant = 'primary',
  children,
}: ISectionLayoutEyebrowProps) => (
  <EyebrowAtom
    as="p"
    variant={variant}
  >
    {children}
  </EyebrowAtom>
);
