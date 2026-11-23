import { Eyebrow as EyebrowAtom } from '@atoms/Eyebrow';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface ISectionLayoutEyebrowProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'p'>, 'children'>
> {
  variant?: 'primary' | 'onInk';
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
