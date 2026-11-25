import { type IContactModuleData } from '@features/marketing/modules/ContactModule';
import { type IHeroModuleData } from '@features/marketing/modules/HeroModule';

export interface IModuleBase {
  _key: string;
  /** Rendered as the section id. */
  anchorId?: string;
}

export type TModule = IHeroModuleData | IContactModuleData;

export interface IPageDefinition {
  modules: TModule[];
}
