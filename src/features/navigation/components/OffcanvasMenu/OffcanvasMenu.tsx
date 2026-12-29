'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { SiteLogo } from '@atoms/SiteLogo';
import { transformNavigationLinks } from '@helpers/adapters/navigation';
import { Drawer } from '@molecules/Drawer';
import { IconButton } from '@molecules/IconButton';
import { type INavListItem, NavList } from '@molecules/NavList';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

import { type TNavigation, type TNavigationLink } from '../../types';

import { useOffcanvasMenu } from './hooks/useOffcanvasMenu';

const MENU_ROW_VARIANTS = [
  'accentYellow',
  'accentPink',
  'accentGreen',
] as const;

const transformMenuLinks = (
  links: TNavigationLink[],
  pathname: string,
): INavListItem[] =>
  transformNavigationLinks(links, pathname).map((link, index) => ({
    ...link,
    variant: MENU_ROW_VARIANTS[index % MENU_ROW_VARIANTS.length],
  }));

export interface IOffcanvasMenu {
  navigation: TNavigation;
}

export const OffcanvasMenu = ({ navigation }: IOffcanvasMenu) => {
  const { label, links, menuAction } = navigation;
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useOffcanvasMenu();
  const isMenuActionCurrent = pathname === menuAction.href;

  return (
    <Drawer
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <Drawer.Trigger
        render={
          <IconButton
            variant="secondary"
            icon="menu"
            label="Open menu"
          />
        }
      />
      <Drawer.Popup>
        <Drawer.Title>
          <VisuallyHidden>Menu</VisuallyHidden>
        </Drawer.Title>
        <div className="flex min-h-20 items-center justify-between gap-3 border-b-3 border-ink pr-4 pl-5">
          <SiteLogo
            label="Pixelhop home"
            layout="full"
          />
          <Drawer.Close
            render={
              <IconButton
                icon="close"
                variant="primary"
                label="Close menu"
              />
            }
          />
        </div>
        <NavList
          label={label}
          size="lg"
          items={transformMenuLinks(links, pathname)}
        />
        <div className="mt-auto flex flex-col px-5 pt-8 pb-7">
          <Button
            as={Link}
            href={menuAction.href}
            size="lg"
            aria-current={isMenuActionCurrent ? 'page' : undefined}
          >
            {menuAction.label}
            <Icon
              name="arrow-right"
              size="inherit"
            />
          </Button>
        </div>
      </Drawer.Popup>
    </Drawer>
  );
};
