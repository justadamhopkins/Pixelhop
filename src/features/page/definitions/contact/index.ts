import { type TPageDefinition } from '@features/page/types';

import { createContactFormModule } from './modules/contact-form';
import { createOutlineHeroModule } from './modules/hero';

export const CONTACT_PAGE: TPageDefinition = {
  modules: [createOutlineHeroModule(), createContactFormModule()],
};
