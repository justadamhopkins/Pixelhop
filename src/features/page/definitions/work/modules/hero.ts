import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createTextHeroModule = (): TTextHeroModuleData => ({
  type: MODULE_TYPE.TEXT_HERO,
  _key: 'hero',
  eyebrow: 'Work',
  title: 'Our',
  highlight: 'work',
  intro:
    'Websites for business owners launching their first site, rebranding, or replacing a dated one.',
});
