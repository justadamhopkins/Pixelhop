import { assertNever } from 'ts-extras';

import { ContactFormModule } from '@features/contact/modules/ContactFormModule';
import { AboutIntroModule } from '@features/marketing/modules/AboutIntroModule';
import { HeroModule } from '@features/marketing/modules/HeroModule';
import { NextLaunchModule } from '@features/marketing/modules/NextLaunchModule';
import { OutlineHeroModule } from '@features/marketing/modules/OutlineHeroModule';
import { TextHeroModule } from '@features/marketing/modules/TextHeroModule';
import { WhyPixelhopModule } from '@features/marketing/modules/WhyPixelhopModule';
import { HowWeWorkModule } from '@features/services/modules/HowWeWorkModule';
import { ServiceDetailsModule } from '@features/services/modules/ServiceDetailsModule';
import { ServicesModule } from '@features/services/modules/ServicesModule';
import { CaseStudiesModule } from '@features/work/modules/CaseStudiesModule';
import { FeaturedWorkModule } from '@features/work/modules/FeaturedWorkModule';

import { MODULE_TYPE } from '../constants';
import { type TModule } from '../types';

export interface IModuleRenderer {
  module: TModule;
}

export const ModuleRenderer = ({ module }: IModuleRenderer) => {
  switch (module.type) {
    case MODULE_TYPE.HERO:
      return <HeroModule {...module} />;
    case MODULE_TYPE.SERVICES:
      return <ServicesModule {...module} />;
    case MODULE_TYPE.SERVICE_DETAILS:
      return <ServiceDetailsModule {...module} />;
    case MODULE_TYPE.FEATURED_WORK:
      return <FeaturedWorkModule {...module} />;
    case MODULE_TYPE.HOW_WE_WORK:
      return <HowWeWorkModule {...module} />;
    case MODULE_TYPE.TEXT_HERO:
      return <TextHeroModule {...module} />;
    case MODULE_TYPE.CASE_STUDIES:
      return <CaseStudiesModule {...module} />;
    case MODULE_TYPE.NEXT_LAUNCH:
      return <NextLaunchModule {...module} />;
    case MODULE_TYPE.OUTLINE_HERO:
      return <OutlineHeroModule {...module} />;
    case MODULE_TYPE.ABOUT_INTRO:
      return <AboutIntroModule {...module} />;
    case MODULE_TYPE.WHY_PIXELHOP:
      return <WhyPixelhopModule {...module} />;
    case MODULE_TYPE.CONTACT_FORM:
      return <ContactFormModule {...module} />;
    default:
      return assertNever(module);
  }
};
