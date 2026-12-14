import { type TPageDefinition } from '@features/page/types';

import { createFeaturedWorkModule } from './modules/featured-work';
import { createHeroModule } from './modules/hero';
import { createHowWeWorkModule } from './modules/how-we-work';
import { createNextLaunchModule } from './modules/next-launch';
import { createServicesModule } from './modules/services';

export const HOME_PAGE: TPageDefinition = {
  modules: [
    createHeroModule(),
    createFeaturedWorkModule(),
    createServicesModule(),
    createHowWeWorkModule(),
    createNextLaunchModule(),
  ],
};
