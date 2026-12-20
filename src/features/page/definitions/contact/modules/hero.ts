import { type TOutlineHeroModuleData } from '@features/marketing/modules/OutlineHeroModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createOutlineHeroModule = (): TOutlineHeroModuleData => ({
  type: MODULE_TYPE.OUTLINE_HERO,
  _key: 'hero',
  title: 'Contact us',
  appearance: { accent: 'blue' },
  intro:
    "Tell us about your business and what you want to build. We'll reply by email, and from then on you'll talk directly with the person building it.",
});
