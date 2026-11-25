import { ContactModule } from '@features/marketing/modules/ContactModule';
import { HeroModule } from '@features/marketing/modules/HeroModule';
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
    case MODULE_TYPE.CONTACT:
      return <ContactModule {...module} />;
    default:
      return assertNever(module);
  }
};
