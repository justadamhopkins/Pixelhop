import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';
import { ListRenderer } from '@utilities/ListRenderer';

import {
  NavListItem,
  type TNavListItemVariants,
} from './components/NavListItem';
import { type TNavListVariants, navListVariants } from './NavList.variants';

export interface INavListItem {
  href: string;
  label: string;
  isCurrent?: boolean;
  variant?: TNavListItemVariants['variant'];
}

export interface INavListProps
  extends
    TNavListVariants,
    Pick<TNavListItemVariants, 'variant'>,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'nav'>, 'children'>> {
  label: string;
  items: INavListItem[];
}

export const NavList = ({
  label,
  items,
  variant,
  size,
  ...rest
}: INavListProps) => {
  return (
    <nav
      {...rest}
      aria-label={label}
    >
      <ul className={navListVariants({ size })}>
        <ListRenderer
          items={items}
          getId={({ item }) => item.href}
          render={({ item }) => (
            <NavListItem
              href={item.href}
              label={item.label}
              isCurrent={item.isCurrent}
              variant={item.variant ?? variant}
              size={size}
            />
          )}
        />
      </ul>
    </nav>
  );
};
