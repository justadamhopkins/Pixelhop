import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

export interface IServiceCardTitleProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'h3'>, 'color'>
> {
  headingAs?: 'h2' | 'h3';
}

export const Title = ({
  headingAs = 'h3',
  children,
  ...rest
}: IServiceCardTitleProps) => (
  <Heading
    {...rest}
    as={headingAs}
    size="titleM"
  >
    {children}
  </Heading>
);
