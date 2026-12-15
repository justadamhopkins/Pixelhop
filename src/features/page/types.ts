import { type TContactFormModuleData } from '@features/contact/modules/ContactFormModule';
import { type TAboutIntroModuleData } from '@features/marketing/modules/AboutIntroModule';
import { type THeroModuleData } from '@features/marketing/modules/HeroModule';
import { type TNextLaunchModuleData } from '@features/marketing/modules/NextLaunchModule';
import { type TOutlineHeroModuleData } from '@features/marketing/modules/OutlineHeroModule';
import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { type TWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';
import { type TServiceDetailsModuleData } from '@features/services/modules/ServiceDetailsModule';
import { type TServicesModuleData } from '@features/services/modules/ServicesModule';
import { type TCaseStudiesModuleData } from '@features/work/modules/CaseStudiesModule';
import { type TFeaturedWorkModuleData } from '@features/work/modules/FeaturedWorkModule';

export type TAccent = 'yellow' | 'pink' | 'blue';

export type TAppearance = {
  accent?: TAccent;
};

export type TModuleBase = {
  _key: string;
  /** Rendered as the section id. */
  anchorId?: string;
  appearance?: TAppearance;
};

export type TModule =
  | THeroModuleData
  | TServicesModuleData
  | TServiceDetailsModuleData
  | TFeaturedWorkModuleData
  | THowWeWorkModuleData
  | TTextHeroModuleData
  | TCaseStudiesModuleData
  | TNextLaunchModuleData
  | TOutlineHeroModuleData
  | TAboutIntroModuleData
  | TWhyPixelhopModuleData
  | TContactFormModuleData;

export type TPageDefinition = {
  modules: TModule[];
};
