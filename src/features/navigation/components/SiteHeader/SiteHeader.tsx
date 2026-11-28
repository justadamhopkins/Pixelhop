import { SiteLogo } from '@atoms/SiteLogo';
import { SiteHeader as SiteHeaderOrganism } from '@organisms/SiteHeader';

import { type TNavigation } from '../../types';
import { DesktopNav } from '../DesktopNav';
import { OffcanvasMenu } from '../OffcanvasMenu';

export interface ISiteHeader {
  navigation: TNavigation;
}

export const SiteHeader = ({ navigation }: ISiteHeader) => (
  <SiteHeaderOrganism>
    <SiteLogo
      label="Pixelhop home"
      layout="full"
    />
    <DesktopNav navigation={navigation} />
    <OffcanvasMenu navigation={navigation} />
  </SiteHeaderOrganism>
);
