import { type IPageDefinition } from '@features/page/types';

import { createContactModule } from './modules/contact';
import { createHeroModule } from './modules/hero';
import { createHowWeWorkModule } from './modules/how-we-work';
import { createTestimonialsModule } from './modules/testimonials';
import { createWhyPixelhopModule } from './modules/why-pixelhop';

export const HOME_PAGE: IPageDefinition = {
  modules: [
    createHeroModule(),
    createWhyPixelhopModule(),
    createHowWeWorkModule(),
    createTestimonialsModule(),
    createContactModule(),
  ],
};
