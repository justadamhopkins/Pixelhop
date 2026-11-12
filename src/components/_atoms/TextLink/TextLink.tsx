import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import { type TTextLinkVariants, textLinkVariants } from './TextLink.variants';

export type TTextLinkProps<C extends ElementType = 'a'> = TPolymorphicProps<
  C,
  TTextLinkVariants & { className?: never }
>;

export const TextLink = <C extends ElementType = 'a'>({
  as,
  variant,
  children,
  ...rest
}: TTextLinkProps<C>) => {
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      {...rest}
      className={textLinkVariants({ variant })}
    >
      {children}
    </Component>
  );
};
