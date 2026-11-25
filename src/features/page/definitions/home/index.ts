import { type IPageDefinition } from '@features/page/types';

import { createContactModule } from './modules/contact';
import { createHeroModule } from './modules/hero';

export const HOME_PAGE: IPageDefinition = {
  modules: [createHeroModule(), createContactModule()],
};
