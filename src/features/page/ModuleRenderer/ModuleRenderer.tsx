import { CallToActionModule } from '@features/marketing/modules/CallToActionModule';
import { ContactModule } from '@features/marketing/modules/ContactModule';
import { HeroModule } from '@features/marketing/modules/HeroModule';
import { TextHeroModule } from '@features/marketing/modules/TextHeroModule';
import { WhyPixelhopModule } from '@features/marketing/modules/WhyPixelhopModule';
import { HowWeWorkModule } from '@features/services/modules/HowWeWorkModule';
import { ServiceDetailsModule } from '@features/services/modules/ServiceDetailsModule';
import { ServicesModule } from '@features/services/modules/ServicesModule';
import { TestimonialsModule } from '@features/testimonials/modules/TestimonialsModule';
import { CaseStudiesModule } from '@features/work/modules/CaseStudiesModule';
import { FeaturedWorkModule } from '@features/work/modules/FeaturedWorkModule';
import { assertNever } from 'ts-extras';

import { MODULE_TYPE } from '../constants';
import { type TModule } from '../types';

export interface IModuleRenderer {
  module: TModule;
}

export const ModuleRenderer = ({ module }: IModuleRenderer) => {
  switch (module.type) {
    case MODULE_TYPE.HERO:
      return <HeroModule {...module} />;
    case MODULE_TYPE.WHY_PIXELHOP:
      return <WhyPixelhopModule {...module} />;
    case MODULE_TYPE.SERVICES:
      return <ServicesModule {...module} />;
    case MODULE_TYPE.SERVICE_DETAILS:
      return <ServiceDetailsModule {...module} />;
    case MODULE_TYPE.FEATURED_WORK:
      return <FeaturedWorkModule {...module} />;
    case MODULE_TYPE.HOW_WE_WORK:
      return <HowWeWorkModule {...module} />;
    case MODULE_TYPE.TESTIMONIALS:
      return <TestimonialsModule {...module} />;
    case MODULE_TYPE.CONTACT:
      return <ContactModule {...module} />;
    case MODULE_TYPE.TEXT_HERO:
      return <TextHeroModule {...module} />;
    case MODULE_TYPE.CASE_STUDIES:
      return <CaseStudiesModule {...module} />;
    case MODULE_TYPE.CALL_TO_ACTION:
      return <CallToActionModule {...module} />;
    default:
      return assertNever(module);
  }
};
