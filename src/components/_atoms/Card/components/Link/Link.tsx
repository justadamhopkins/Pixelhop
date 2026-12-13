import { type TWithoutClassName } from '@typings/utils';
import NextLink from 'next/link';
import { type ComponentProps } from 'react';

import { cardLinkVariants } from './Link.variants';

export type TCardLinkProps = TWithoutClassName<ComponentProps<typeof NextLink>>;

export const Link = ({ children, ...rest }: TCardLinkProps) => (
  <NextLink
    {...rest}
    data-card-link={true}
    className={cardLinkVariants()}
  >
    {children}
  </NextLink>
);
