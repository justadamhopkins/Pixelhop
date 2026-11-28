'use client';

import { Button } from '@atoms/Button';
import { SiteLogo } from '@atoms/SiteLogo';
import { Dialog } from '@molecules/Dialog';
import { IconButton } from '@molecules/IconButton';
import { NavList } from '@molecules/NavList';
import { VisuallyHidden } from '@utilities/VisuallyHidden';
import Link from 'next/link';

import { useNavigationLinks } from '../../hooks/useNavigationLinks';
import { type TNavigation } from '../../types';

import { CloseOnDesktop } from './components/CloseOnDesktop';
import { useOffcanvasMenu } from './hooks/useOffcanvasMenu';

export interface IOffcanvasMenu {
  navigation: TNavigation;
}

export const OffcanvasMenu = ({ navigation }: IOffcanvasMenu) => {
  const { links, action } = navigation;
  const items = useNavigationLinks(links);
  const { isOpen, setIsOpen, close } = useOffcanvasMenu();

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
        <CloseOnDesktop onDesktop={close} />
        <Dialog.Title>
          <VisuallyHidden>Menu</VisuallyHidden>
        </Dialog.Title>
        <div className="flex min-h-20 items-center justify-between gap-3 border-b-4 border-ink pr-4 pl-5">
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
          items={items}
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
      </Dialog.Popup>
    </Dialog>
  );
};
