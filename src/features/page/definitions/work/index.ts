import { type TPageDefinition } from '@features/page/types';

import { createCaseStudiesModule } from './modules/case-studies';
import { createTextHeroModule } from './modules/hero';
import { createNextLaunchModule } from './modules/next-launch';

export const WORK_PAGE: TPageDefinition = {
  modules: [
    createTextHeroModule(),
    createCaseStudiesModule(),
    createNextLaunchModule(),
  ],
};
