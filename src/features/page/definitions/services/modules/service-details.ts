import { MODULE_TYPE } from '@features/page/constants';
import { type TServiceDetailsModuleData } from '@features/services/modules/ServiceDetailsModule';

export const createServiceDetailsModule = (): TServiceDetailsModuleData => ({
  type: MODULE_TYPE.SERVICE_DETAILS,
  _key: 'service-details',
  title: 'Our services',
  services: [
    {
      slug: 'design',
      title: 'Website design',
      text: 'A custom design shaped around your business.',
      art: 'WEBSITE_DESIGN',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'development',
      title: 'Website development',
      text: 'Sites that load fast and work on phones.',
      art: 'WEBSITE_DEVELOPMENT',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'branding',
      title: 'Branding and rebrands',
      text: 'A new look, or a fresh one, that fits your business.',
      art: 'BRANDING',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'care',
      title: 'Care and updates',
      text: 'We keep your site up to date after launch.',
      art: 'CARE',
      action: { label: 'Start your project', href: '/contact' },
    },
  ],
});
