import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface IProjectCardTitleProps extends TWithoutClassName<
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
}: IProjectCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="displayS"
  >
    {href ? <Card.Link href={href}>{children}</Card.Link> : children}
  </Heading>
);
