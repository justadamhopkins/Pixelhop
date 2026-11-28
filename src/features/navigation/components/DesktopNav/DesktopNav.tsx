'use client';

import { Button } from '@atoms/Button';
import { NavList } from '@molecules/NavList';
import Link from 'next/link';

import { useNavigationLinks } from '../../hooks/useNavigationLinks';
import { type TNavigation } from '../../types';

export interface IDesktopNav {
  navigation: TNavigation;
}

export const DesktopNav = ({ navigation }: IDesktopNav) => {
  const { links, action } = navigation;
  const items = useNavigationLinks(links);

  return (
    <div className="hidden items-center gap-6 md:flex lg:gap-8">
      <NavList
        label="Main"
        size="md"
        items={items}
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
