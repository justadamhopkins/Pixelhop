'use client';

import { Button } from '@atoms/Button';
import { transformNavigationLinks } from '@helpers/adapters/navigation';
import { NavList } from '@molecules/NavList';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { type TNavigation } from '../../types';

export interface IDesktopNav {
  navigation: TNavigation;
}

export const DesktopNav = ({ navigation }: IDesktopNav) => {
  const { label, links, action } = navigation;
  const pathname = usePathname();

  return (
    <div className="hidden items-center gap-8 lg:flex">
      <NavList
        label={label}
        size="md"
        items={transformNavigationLinks(links, pathname)}
      />
      {/* Secondary, so the page's own primary action (the hero's XL button
          on the home page) is the only yellow button on screen. */}
      <Button
        as={Link}
        href={action.href}
        variant="secondary"
        size="sm"
      >
        {action.label}
      </Button>
    </div>
  );
};
