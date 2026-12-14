import { type TPageDefinition } from '@features/page/types';

import { createAboutIntroModule } from './modules/about-intro';
import { createOutlineHeroModule } from './modules/hero';
import { createNextLaunchModule } from './modules/next-launch';
import { createWhyPixelhopModule } from './modules/why-pixelhop';

export const ABOUT_PAGE: TPageDefinition = {
  modules: [
    createOutlineHeroModule(),
    createAboutIntroModule(),
    createWhyPixelhopModule(),
    createNextLaunchModule(),
  ],
};
