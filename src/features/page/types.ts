import { type TCallToActionModuleData } from '@features/marketing/modules/CallToActionModule';
import { type TContactModuleData } from '@features/marketing/modules/ContactModule';
import { type THeroModuleData } from '@features/marketing/modules/HeroModule';
import { type TTextHeroModuleData } from '@features/marketing/modules/TextHeroModule';
import { type TWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { type THowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';
import { type TServiceDetailsModuleData } from '@features/services/modules/ServiceDetailsModule';
import { type TServicesModuleData } from '@features/services/modules/ServicesModule';
import { type TTestimonialsModuleData } from '@features/testimonials/modules/TestimonialsModule';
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
  /** Presentation only. Values are theme colour names, never variant keys. */
  appearance?: TAppearance;
};

export type TModule =
  | THeroModuleData
  | TWhyPixelhopModuleData
  | TServicesModuleData
  | TServiceDetailsModuleData
  | TFeaturedWorkModuleData
  | THowWeWorkModuleData
  | TTestimonialsModuleData
  | TContactModuleData
  | TTextHeroModuleData
  | TCaseStudiesModuleData
  | TCallToActionModuleData;

export type TPageDefinition = {
  modules: TModule[];
};
