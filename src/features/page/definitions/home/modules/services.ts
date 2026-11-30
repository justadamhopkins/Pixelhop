import { MODULE_TYPE } from '@features/page/constants';
import { type TServicesModuleData } from '@features/services/modules/ServicesModule';

export const createServicesModule = (): TServicesModuleData => ({
  type: MODULE_TYPE.SERVICES,
  _key: 'services',
  eyebrow: 'Services',
  title: 'What we do',
  action: { label: 'See all services', href: '/services' },
  services: [
    {
      title: 'Website design',
      text: 'A custom design shaped around your business.',
      href: '/services',
    },
    {
      title: 'Website development',
      text: 'Fast, solid sites built with the latest technology.',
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
