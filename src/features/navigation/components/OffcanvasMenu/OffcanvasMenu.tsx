'use client';

import { Button } from '@atoms/Button';
import { SiteLogo } from '@atoms/SiteLogo';
import { transformNavigationLinks } from '@helpers/adapters/navigation';
import { Drawer } from '@molecules/Drawer';
import { IconButton } from '@molecules/IconButton';
import { NavList } from '@molecules/NavList';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { type TNavigation } from '../../types';

import { useOffcanvasMenu } from './hooks/useOffcanvasMenu';

export interface IOffcanvasMenu {
  navigation: TNavigation;
}

export const OffcanvasMenu = ({ navigation }: IOffcanvasMenu) => {
  const { label, links, action } = navigation;
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useOffcanvasMenu();

  return (
    <Drawer
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className="lg:hidden">
        <Drawer.Trigger
          render={
            <IconButton
              variant="secondary"
              icon="menu"
              label="Open menu"
            />
          }
        />
      </div>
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
          items={transformNavigationLinks(links, pathname)}
        />
        <div className="flex flex-col px-5 pt-8 pb-7">
          <Button
            as={Link}
            href={action.href}
            size="lg"
          >
            {action.label}
          </Button>
        </div>
      </Drawer.Popup>
    </Drawer>
  );
};
