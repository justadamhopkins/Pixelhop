import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { Action } from './components/Action';
import { Links } from './components/Links';
import { Logo } from './components/Logo';
import { Menu } from './components/Menu';
import { type TNavPillVariants, navPillVariants } from './NavPill.variants';

export interface INavPillProps
  extends
    TNavPillVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {}

/**
 * Outlined pill for the site header. Compose `NavPill.Logo`, `NavPill.Links`,
 * `NavPill.Action` and `NavPill.Menu` as children. Links and Action hide below
 * `lg`, where Menu shows.
 */
export const NavPill = ({ variant, children, ...rest }: INavPillProps) => (
  <div
    {...rest}
    className={navPillVariants({ variant }).root}
  >
    {children}
  </div>
);

NavPill.Logo = Logo;
NavPill.Links = Links;
NavPill.Action = Action;
NavPill.Menu = Menu;
