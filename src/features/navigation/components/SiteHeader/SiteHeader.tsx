import { Container } from '@atoms/Container';
import { SiteLogo } from '@atoms/SiteLogo';
import { HeadRoom } from '@molecules/HeadRoom';

import { type TNavigation } from '../../types';
import { DesktopNav } from '../DesktopNav';
import { OffcanvasMenu } from '../OffcanvasMenu';

export interface ISiteHeader {
  navigation: TNavigation;
}

export const SiteHeader = ({ navigation }: ISiteHeader) => (
  <HeadRoom>
    <Container>
      <div className="flex items-center justify-between gap-4 py-3.5">
        <SiteLogo
          label="Pixelhop home"
          layout="full"
        />
        <DesktopNav navigation={navigation} />
        <OffcanvasMenu navigation={navigation} />
      </div>
    </Container>
  </HeadRoom>
);
