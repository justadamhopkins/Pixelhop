import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface IServiceDetailTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
  href?: string;
}

export const Title = ({
  headingAs = 'h3',
  href,
  children,
  ...rest
}: IServiceDetailTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="titleL"
  >
    {href ? <Card.Link href={href}>{children}</Card.Link> : children}
  </Heading>
);
