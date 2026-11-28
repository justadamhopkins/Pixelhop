import { type TNavigationLink } from '@features/navigation/types';
import { type INavListItem } from '@molecules/NavList';

export const transformNavigationLinks = (
  links: TNavigationLink[],
  pathname: string,
): INavListItem[] =>
  links.map(link => ({
    label: link.label,
    href: link.href,
    isCurrent: link.href === pathname,
  }));
