import { type TPageDefinition } from '@features/page/types';

import { createFeaturedWorkModule } from './modules/featured-work';
import { createHeroModule } from './modules/hero';
import { createHowWeWorkModule } from './modules/how-we-work';
import { createServicesModule } from './modules/services';
import { createWhyPixelhopModule } from './modules/why-pixelhop';

export const HOME_PAGE: TPageDefinition = {
  modules: [
    createHeroModule(),
    createFeaturedWorkModule(),
    createServicesModule(),
    createWhyPixelhopModule(),
    createHowWeWorkModule(),
  ],
};
