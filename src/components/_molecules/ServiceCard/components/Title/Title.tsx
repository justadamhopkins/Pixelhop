import { type ComponentPropsWithoutRef } from 'react';

import { Card } from '@atoms/Card';
import { Heading, type THeadingVariants } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';

export interface IServiceCardTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
  href?: string;
  size?: Extract<NonNullable<THeadingVariants['size']>, 'titleS' | 'titleL'>;
}

export const Title = ({
  headingAs = 'h3',
  href,
  size = 'titleS',
  children,
  ...rest
}: IServiceCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size={size}
  >
    {href ? <Card.Link href={href}>{children}</Card.Link> : children}
  </Heading>
);
