import { type ComponentPropsWithoutRef } from 'react';

import { Heading, type THeadingVariants } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';

export interface ISectionLayoutTitleProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'h2'>, 'id' | 'children'>
> {
  as?: 'h1' | 'h2';
  size?: Extract<
    NonNullable<THeadingVariants['size']>,
    'displayXl' | 'displayL' | 'displayM' | 'displayS' | 'titleL'
  >;
  variant?: THeadingVariants['variant'];
}

export const Title = ({
  id,
  as = 'h2',
  size = 'displayM',
  variant = 'primary',
  children,
}: ISectionLayoutTitleProps) => (
  <Heading
    id={id}
    as={as}
    size={size}
    variant={variant}
  >
    {children}
  </Heading>
);
