import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TCardVariants, cardVariants } from './Card.variants';
import { Link } from './components/Link';

export type TCardProps<C extends ElementType = 'div'> = TPolymorphicProps<
  C,
  TCardVariants
>;

export const Card = <C extends ElementType = 'div'>({
  as,
  variant,
  size,
  isInteractive,
  isFullBleed,
  children,
  ...rest
}: TCardProps<C>) => {
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      {...rest}
      className={cardVariants({ variant, size, isFullBleed, isInteractive })}
    >
      {children}
    </Component>
  );
};

Card.Link = Link;
