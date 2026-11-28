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
    <div className="hidden items-center gap-6 md:flex lg:gap-8">
      <NavList
        label={label}
        size="md"
        items={transformNavigationLinks(links, pathname)}
      />
      <Button
        as={Link}
        href={action.href}
        size="sm"
      >
        {action.label}
      </Button>
    </div>
  );
};
