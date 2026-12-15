import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createTextHeroModule = (): TTextHeroModuleData => ({
  type: MODULE_TYPE.TEXT_HERO,
  _key: 'hero',
  appearance: { accent: 'pink' },
  title: 'Our',
  highlight: 'work',
  tilePattern: [
    ['primary', 'secondary', 'primary'],
    ['secondary', 'primary', 'primary', 'secondary'],
  ],
  intro:
    'Websites for business owners launching their first site, rebranding, or replacing a dated one. We design and build each one with current AI tools, so projects move fast, and you deal directly with whoever does the work, from the first call to launch day.',
});
