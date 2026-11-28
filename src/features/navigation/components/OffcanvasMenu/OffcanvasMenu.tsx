'use client';

import { Button } from '@atoms/Button';
import { SiteLogo } from '@atoms/SiteLogo';
import { TextLink } from '@atoms/TextLink';
import { IconButton } from '@molecules/IconButton';
import { NavList, type INavListItem } from '@molecules/NavList';
import { OffcanvasMenu as OffcanvasMenuOrganism } from '@organisms/OffcanvasMenu';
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
  const { links, action, email } = navigation;
  const pathname = usePathname();
  const { isOpen, setIsOpen } = useOffcanvasMenu();

  return (
    <OffcanvasMenuOrganism
      open={isOpen}
      onOpenChange={setIsOpen}
    >
      <div className="lg:hidden">
        <OffcanvasMenuOrganism.Trigger
          render={
            <IconButton
              variant="secondary"
              icon="menu"
              label="Open menu"
            />
          }
        />
      </div>
      <OffcanvasMenuOrganism.Panel title="Menu">
        <OffcanvasMenuOrganism.Header closeLabel="Close menu">
          <SiteLogo
            label="Pixelhop home"
            layout="full"
          />
        </OffcanvasMenuOrganism.Header>
        <OffcanvasMenuOrganism.Nav>
          <NavList
            label="Main"
            size="lg"
            items={transformLinks(links, pathname)}
          />
        </OffcanvasMenuOrganism.Nav>
        <OffcanvasMenuOrganism.Footer>
          <Button
            as={Link}
            href={action.href}
            size="lg"
          >
            {action.label}
          </Button>
          <TextLink href={`mailto:${email}`}>{email}</TextLink>
        </OffcanvasMenuOrganism.Footer>
      </OffcanvasMenuOrganism.Panel>
    </OffcanvasMenuOrganism>
  );
};
