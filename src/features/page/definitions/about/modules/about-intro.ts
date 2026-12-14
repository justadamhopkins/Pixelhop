import { type TAboutIntroModuleData } from '@features/marketing/modules/AboutIntroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createAboutIntroModule = (): TAboutIntroModuleData => ({
  type: MODULE_TYPE.ABOUT_INTRO,
  _key: 'about-intro',
  title: 'Who we are',
  paragraphs: [
    'Pixelhop is an AI-native web studio. We design, write and build your site with current AI tools, so it goes live sooner.',
    "The tools do the heavy lifting. We make the calls: what your site says, how it looks, and when it's ready to launch.",
    'You talk to whoever does the work, directly, the whole way through.',
  ],
});
