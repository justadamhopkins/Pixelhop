import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface ICaseStudyTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h2'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
}

export const Title = ({
  headingAs = 'h2',
  children,
  ...rest
}: ICaseStudyTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="displayM"
  >
    {children}
  </Heading>
);
