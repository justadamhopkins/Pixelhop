import { Icon } from '@atoms/Icon';
import { NavLink } from '@atoms/NavLink';
import { type TWithoutClassName } from '@typings/utils';
import Link from 'next/link';
import { type ComponentPropsWithoutRef } from 'react';

import { type TNavListVariants, navListVariants } from './NavList.variants';

export interface INavListItem {
  href: string;
  label: string;
  isCurrent?: boolean;
}

export interface INavListProps
  extends
    TNavListVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'nav'>, 'children'>> {
  /** Accessible name of the nav landmark, e.g. "Main". */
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
  const classNames = navListVariants({ variant, size });

  return (
    <nav
      {...rest}
      aria-label={label}
      className={classNames.root}
    >
      <ul className={classNames.list}>
        {items.map(item => (
          <li
            key={item.href}
            className={classNames.item}
          >
            <NavLink
              as={Link}
              href={item.href}
              size={size}
              isCurrent={item.isCurrent}
            >
              {item.label}
              {size === 'lg' && <Icon name="arrow-right" />}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};
