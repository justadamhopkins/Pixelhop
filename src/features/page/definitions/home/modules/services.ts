import { MODULE_TYPE } from '@features/page/constants';
import { type TServicesModuleData } from '@features/services/modules/ServicesModule';

export const createServicesModule = (): TServicesModuleData => ({
  type: MODULE_TYPE.SERVICES,
  _key: 'services',
  title: 'What we do',
  action: { label: 'See all services', href: '/services' },
  services: [
    {
      title: 'Design',
      text: 'A custom design shaped around your business, not a template.',
      href: '/services',
      art: 'WEBSITE_DESIGN',
    },
    {
      title: 'Development',
      text: 'Sites, online shops and web apps that load fast and work on any device.',
      href: '/services',
    },
    {
      title: 'Branding and rebrands',
      text: 'A new look for a new business, or a fresh one for an existing one.',
      href: '/services',
    },
    {
      title: 'Care and updates',
      text: 'We keep everything up to date and working after launch.',
      href: '/services',
    },
  ],
});
