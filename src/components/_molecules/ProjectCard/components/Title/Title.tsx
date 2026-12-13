import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface IProjectCardTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
}

export const Title = ({
  headingAs = 'h3',
  children,
  ...rest
}: IProjectCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="displayS"
  >
    {children}
  </Heading>
);
