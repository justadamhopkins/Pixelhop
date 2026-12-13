import { Icon } from '@atoms/Icon';
import { NavLink } from '@atoms/NavLink';
import Link from 'next/link';

import {
  type TNavListItemVariants,
  navListItemVariants,
} from './NavListItem.variants';

export interface INavListItemProps extends TNavListItemVariants {
  href: string;
  label: string;
  isCurrent?: boolean;
}

export const NavListItem = ({
  href,
  label,
  isCurrent,
  variant,
  size,
}: INavListItemProps) => (
  <li className={navListItemVariants({ variant, size })}>
    <NavLink
      as={Link}
      href={href}
      size={size}
      isCurrent={isCurrent}
    >
      {label}
      {size === 'lg' && (
        <Icon
          name="arrow-right"
          size="inherit"
        />
      )}
    </NavLink>
  </li>
);
