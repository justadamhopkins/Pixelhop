import { type ComponentPropsWithoutRef } from 'react';

import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';

export interface ICaseStudyTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h2'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
  href?: string;
}

export const Title = ({
  headingAs = 'h2',
  href,
  children,
  ...rest
}: ICaseStudyTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="displayS"
  >
    {href ? <Card.Link href={href}>{children}</Card.Link> : children}
  </Heading>
);
