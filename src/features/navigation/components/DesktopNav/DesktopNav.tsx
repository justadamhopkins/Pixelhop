'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { transformNavigationLinks } from '@helpers/adapters/navigation';
import { NavList } from '@molecules/NavList';
import { NavPill } from '@molecules/NavPill';

import { type TNavigation } from '../../types';

export interface IDesktopNav {
  navigation: TNavigation;
}

export const DesktopNav = ({ navigation }: IDesktopNav) => {
  const { label, links, action } = navigation;
  const pathname = usePathname();
  const isActionCurrent = pathname === action.href;

  return (
    <>
      <NavPill.Links>
        <NavList
          label={label}
          size="md"
          items={transformNavigationLinks(links, pathname)}
        />
      </NavPill.Links>
      <NavPill.Action>
        <Button
          as={Link}
          href={action.href}
          variant="primary"
          size="sm"
          aria-current={isActionCurrent ? 'page' : undefined}
        >
          {action.label}
          <Icon
            name="arrow-up-right"
            size="inherit"
          />
        </Button>
      </NavPill.Action>
    </>
  );
};
