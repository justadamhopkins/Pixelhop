import { type IPageDefinition } from '@features/page/types';

import { createContactModule } from './modules/contact';
import { createFeaturedWorkModule } from './modules/featured-work';
import { createHeroModule } from './modules/hero';
import { createHowWeWorkModule } from './modules/how-we-work';
import { createServicesModule } from './modules/services';
import { createTestimonialsModule } from './modules/testimonials';
import { createWhyPixelhopModule } from './modules/why-pixelhop';

export const HOME_PAGE: IPageDefinition = {
  modules: [
    createHeroModule(),
    createWhyPixelhopModule(),
    createServicesModule(),
    createFeaturedWorkModule(),
    createHowWeWorkModule(),
    createTestimonialsModule(),
    createContactModule(),
  ],
};
