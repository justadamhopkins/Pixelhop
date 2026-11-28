import { Button } from '@atoms/Button';
import { SiteLogo } from '@atoms/SiteLogo';
import { NavList, type INavListItem } from '@molecules/NavList';
import { SiteHeader as SiteHeaderOrganism } from '@organisms/SiteHeader';
import Link from 'next/link';

import { type TNavigation, type TNavigationLink } from '../../types';
import { OffcanvasMenu } from '../OffcanvasMenu';

export interface ISiteHeader {
  navigation: TNavigation;
}

const transformLinks = (links: TNavigationLink[]): INavListItem[] =>
  links.map(link => ({ label: link.label, href: link.href }));

export const SiteHeader = ({ navigation }: ISiteHeader) => {
  const { links, action } = navigation;

  return (
    <SiteHeaderOrganism>
      <div className="hidden lg:flex">
        <SiteLogo
          label="Pixelhop home"
          layout="full"
        />
      </div>
      <div className="lg:hidden">
        <SiteLogo
          label="Pixelhop home"
          layout="mark"
        />
      </div>
      <div className="flex items-center gap-3 md:gap-6 lg:gap-8">
        <div className="hidden md:block">
          <NavList
            label="Main"
            size="md"
            items={transformLinks(links)}
          />
        </div>
        <div className="hidden md:flex">
          <Button
            as={Link}
            href={action.href}
            size="sm"
          >
            {action.label}
          </Button>
        </div>
        <OffcanvasMenu navigation={navigation} />
      </div>
    </SiteHeaderOrganism>
  );
};
