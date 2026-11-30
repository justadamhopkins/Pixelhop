import { type TPageDefinition } from '@features/page/types';

import { createCallToActionModule } from './modules/cta';
import { createTextHeroModule } from './modules/hero';
import { createHowWeWorkModule } from './modules/how-we-work';
import { createServiceDetailsModule } from './modules/service-details';

export const SERVICES_PAGE: TPageDefinition = {
  modules: [
    createTextHeroModule(),
    createServiceDetailsModule(),
    createHowWeWorkModule(),
    createCallToActionModule(),
  ],
};
