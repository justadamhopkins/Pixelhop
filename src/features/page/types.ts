import { type IContactModuleData } from '@features/marketing/modules/ContactModule';
import { type IHeroModuleData } from '@features/marketing/modules/HeroModule';
import { type IWhyPixelhopModuleData } from '@features/marketing/modules/WhyPixelhopModule';
import { type IHowWeWorkModuleData } from '@features/services/modules/HowWeWorkModule';
import { type ITestimonialsModuleData } from '@features/testimonials/modules/TestimonialsModule';

export interface IModuleBase {
  _key: string;
  /** Rendered as the section id. */
  anchorId?: string;
}

export type TModule =
  | IHeroModuleData
  | IWhyPixelhopModuleData
  | IHowWeWorkModuleData
  | ITestimonialsModuleData
  | IContactModuleData;

export interface IPageDefinition {
  modules: TModule[];
}
