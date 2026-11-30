import { type TCallToActionModuleData } from '@features/marketing/modules/CallToActionModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createCallToActionModule = (): TCallToActionModuleData => ({
  type: MODULE_TYPE.CALL_TO_ACTION,
  _key: 'cta',
  title: 'Next launch:',
  highlight: 'yours.',
  action: { label: 'Start your project', href: '/contact' },
});
