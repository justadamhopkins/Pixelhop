import { type ElementType } from 'react';

import { type TPolymorphicProps } from '@typings/polymorphic';

import { type TTextLinkVariants, textLinkVariants } from './TextLink.variants';

export type TTextLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  TTextLinkVariants
>;

export const TextLink = <C extends ElementType = 'a'>({
  as,
  variant,
  size,
  children,
  ...rest
}: TTextLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      className={textLinkVariants({ variant, size })}
    >
      {children}
    </Component>
  );
};
