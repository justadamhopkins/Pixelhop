import { MODULE_TYPE } from '@features/page/constants';
import { type TServicesModuleData } from '@features/services/modules/ServicesModule';

export const createServicesModule = (): TServicesModuleData => ({
  type: MODULE_TYPE.SERVICES,
  _key: 'services',
  title: 'Four jobs we take on',
  action: { label: 'See all services', href: '/services' },
  services: [
    {
      title: 'Website design',
      text: 'A custom design shaped around your business.',
      href: '/services',
      art: 'WEBSITE_DESIGN',
    },
    {
      title: 'Website development',
      text: 'Sites that load fast and work on phones.',
      href: '/services',
    },
    {
      title: 'Branding and rebrands',
      text: 'A new look, or a fresh one, that fits your business.',
      href: '/services',
    },
    {
      title: 'Care and updates',
      text: 'We keep your site up to date after launch.',
      href: '/services',
    },
  ],
});
