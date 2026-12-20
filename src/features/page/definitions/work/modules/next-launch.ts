import { type TNextLaunchModuleData } from '@features/marketing/modules/NextLaunchModule';
import { MODULE_TYPE } from '@features/page/constants';

export const createNextLaunchModule = (): TNextLaunchModuleData => ({
  type: MODULE_TYPE.NEXT_LAUNCH,
  _key: 'next-launch',
  title: 'Next launch: yours.',
  action: { label: 'Start your project', href: '/contact' },
  slotLabel: 'Your project here',
});
