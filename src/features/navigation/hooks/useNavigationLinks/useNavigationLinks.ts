import { type INavListItem } from '@molecules/NavList';
import { usePathname } from 'next/navigation';

import { type TNavigationLink } from '../../types';

const transformLinks = (
  links: TNavigationLink[],
  pathname: string,
): INavListItem[] =>
  links.map(link => ({
    label: link.label,
    href: link.href,
    isCurrent: link.href === pathname,
  }));

export const useNavigationLinks = (links: TNavigationLink[]) =>
  transformLinks(links, usePathname());
