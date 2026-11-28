'use client';

import { Button } from '@atoms/Button';
import { SiteLogo } from '@atoms/SiteLogo';
import { Dialog } from '@molecules/Dialog';
import { IconButton } from '@molecules/IconButton';
import { NavList, type INavListItem } from '@molecules/NavList';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { type TNavigation, type TNavigationLink } from '../../types';

import { useOffcanvasMenu } from './hooks/useOffcanvasMenu';

export interface IOffcanvasMenu {
  navigation: TNavigation;
}

const transformLinks = (
  links: TNavigationLink[],
  pathname: string,
): INavListItem[] =>
  links.map(link => ({
    label: link.label,
    href: link.href,
    isCurrent: link.href === pathname,
  }));

export const OffcanvasMenu = ({ navigation }: IOffcanvasMenu) => {
  const { links, action } = navigation;
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useOffcanvasMenu();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className="md:hidden">
        <Dialog.Trigger
          render={
            <IconButton
              variant="secondary"
              icon="menu"
              label="Open menu"
            />
          }
        />
      </div>
      <Dialog.Popup>
        <Dialog.Title>
          <VisuallyHidden>Menu</VisuallyHidden>
        </Dialog.Title>
        <div className="flex min-h-20 items-center justify-between gap-3 border-b-4 border-ink py-0 pr-4 pl-5">
          <SiteLogo
            label="Pixelhop home"
            layout="full"
          />
          <Dialog.Close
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
          label="Main"
          size="lg"
          items={transformLinks(links, pathname)}
        />
        <div className="flex flex-col gap-3 px-5 pt-8 pb-7">
          <Button
            as={Link}
            href={action.href}
            size="lg"
          >
            {action.label}
          </Button>
        </div>
      </Dialog.Popup>
    </Dialog>
  );
};
