import { type TAboutIntroModuleData } from '@features/marketing/modules/AboutIntroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createAboutIntroModule = (): TAboutIntroModuleData => ({
  type: MODULE_TYPE.ABOUT_INTRO,
  _key: 'about-intro',
  title: 'Who we are',
  paragraphs: [
    'Pixelhop is an AI-native digital design studio based in Buckinghamshire. We design, write and build websites and applications, from a site you can update yourself to an online shop or a custom web app.',
    "AI workflows do the heavy lifting, so your project goes live sooner. We make the calls: what it says, how it looks, and when it's ready to launch.",
    'There are no account managers or hand-offs. The person you speak to on day one is the person building your project.',
  ],
});
