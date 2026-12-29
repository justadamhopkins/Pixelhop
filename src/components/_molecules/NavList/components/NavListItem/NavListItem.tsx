import Link from 'next/link';

import { Icon } from '@atoms/Icon';
import { NavLink, type TNavLinkVariants } from '@atoms/NavLink';
import { type TMaybeUndefined } from '@typings/utils';

import {
  type TNavListItemVariants,
  navListItemVariants,
} from './NavListItem.variants';

const NAV_LINK_VARIANT = {
  primary: 'primary',
  onInk: 'onInk',
  accentYellow: 'primary',
  accentPink: 'primary',
  accentGreen: 'primary',
} as const satisfies Record<
  NonNullable<TNavListItemVariants['variant']>,
  TNavLinkVariants['variant']
>;

export interface INavListItemProps extends TNavListItemVariants {
  href: string;
  label: string;
  isCurrent?: TMaybeUndefined<boolean>;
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
      variant={NAV_LINK_VARIANT[variant ?? 'primary']}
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
