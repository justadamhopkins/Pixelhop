import { ContactModule } from '@features/marketing/modules/ContactModule';
import { HeroModule } from '@features/marketing/modules/HeroModule';
import { WhyPixelhopModule } from '@features/marketing/modules/WhyPixelhopModule';
import { HowWeWorkModule } from '@features/services/modules/HowWeWorkModule';
import { TestimonialsModule } from '@features/testimonials/modules/TestimonialsModule';
import { assertNever } from 'ts-extras';

import { MODULE_TYPE } from '../constants';
import { type TModule } from '../types';

export interface IModuleRendererProps {
  module: TModule;
}

export const ModuleRenderer = ({ module }: IModuleRendererProps) => {
  switch (module.type) {
    case MODULE_TYPE.HERO:
      return <HeroModule {...module} />;
    case MODULE_TYPE.WHY_PIXELHOP:
      return <WhyPixelhopModule {...module} />;
    case MODULE_TYPE.HOW_WE_WORK:
      return <HowWeWorkModule {...module} />;
    case MODULE_TYPE.TESTIMONIALS:
      return <TestimonialsModule {...module} />;
    case MODULE_TYPE.CONTACT:
      return <ContactModule {...module} />;
    default:
      return assertNever(module);
  }
};
