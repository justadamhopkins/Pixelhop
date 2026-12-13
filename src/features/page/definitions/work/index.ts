import { type TPageDefinition } from '@features/page/types';

import { createCaseStudiesModule } from './modules/case-studies';
import { createTextHeroModule } from './modules/hero';

export const WORK_PAGE: TPageDefinition = {
  modules: [createTextHeroModule(), createCaseStudiesModule()],
};
