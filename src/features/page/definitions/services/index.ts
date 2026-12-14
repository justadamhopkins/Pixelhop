import { type TPageDefinition } from '@features/page/types';

import { createTextHeroModule } from './modules/hero';
import { createNextLaunchModule } from './modules/next-launch';
import { createServiceDetailsModule } from './modules/service-details';

export const SERVICES_PAGE: TPageDefinition = {
  modules: [
    createTextHeroModule(),
    createServiceDetailsModule(),
    createNextLaunchModule(),
  ],
};
