import { TextLink } from '@atoms/TextLink';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { ListRenderer } from '@utilities/ListRenderer';
import Link from 'next/link';
import { type ElementType } from 'react';

import {
  type TLinkGroupVariants,
  linkGroupVariants,
} from './LinkGroup.variants';

export interface ILinkGroupItem {
  href: string;
  label: string;
}

export type TLinkGroupProps<C extends ElementType = 'div'> = TPolymorphicProps<
  C,
  TLinkGroupVariants & {
    label: string;
    items: ILinkGroupItem[];
  }
>;

export const LinkGroup = <C extends ElementType = 'div'>({
  as,
  label,
  items,
  variant,
  ...rest
}: TLinkGroupProps<C>) => {
  const Component: ElementType = as ?? 'div';
  const classNames = linkGroupVariants({ variant });

  return (
    <Component
      {...rest}
      className={classNames.root}
    >
      <p className={classNames.label}>{label}</p>
      <ul className={classNames.list}>
        <ListRenderer
          items={items}
          getId={({ item }) => item.href}
          render={({ item }) => (
            <li>
              <TextLink
                as={Link}
                href={item.href}
              >
                {item.label}
              </TextLink>
            </li>
          )}
        />
      </ul>
    </Component>
  );
};
