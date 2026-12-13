import { Container } from '@atoms/Container';
import { SiteLogo } from '@atoms/SiteLogo';
import { HeadRoom } from '@molecules/HeadRoom';
import { NavPill } from '@molecules/NavPill';

import { type TNavigation } from '../../types';
import { DesktopNav } from '../DesktopNav';
import { OffcanvasMenu } from '../OffcanvasMenu';

export interface ISiteHeader {
  navigation: TNavigation;
}

export const SiteHeader = ({ navigation }: ISiteHeader) => (
  <HeadRoom>
    <Container>
      <div className="py-retro-l">
        <NavPill>
          <NavPill.Logo>
            <SiteLogo
              label="Pixelhop home"
              layout="full"
            />
          </NavPill.Logo>
          <DesktopNav navigation={navigation} />
          <NavPill.Menu>
            <OffcanvasMenu navigation={navigation} />
          </NavPill.Menu>
        </NavPill>
      </div>
    </Container>
  </HeadRoom>
);
