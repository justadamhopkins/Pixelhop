import { MODULE_TYPE } from '@features/page/constants';
import { type IServicesModuleData } from '@features/services/modules/ServicesModule';

export const createServicesModule = (): IServicesModuleData => ({
  type: MODULE_TYPE.SERVICES,
  _key: 'services',
  eyebrow: '02 Services',
  title: 'What we do',
  action: { label: 'See all services', href: '/services' },
  services: [
    {
      number: '01',
      tag: 'Design',
      title: 'Website design',
      text: 'A custom design shaped around your business.',
      href: '/services',
      ctaLabel: 'Learn more',
    },
    {
      number: '02',
      tag: 'Build',
      title: 'Website development',
      text: 'Fast, solid sites built with the latest technology.',
      href: '/services',
      ctaLabel: 'Learn more',
    },
    {
      number: '03',
      tag: 'Brand',
      title: 'Branding and rebrands',
      text: 'A new look, or a fresh one, that fits your business.',
      href: '/services',
      ctaLabel: 'Learn more',
    },
    {
      number: '04',
      tag: 'Support',
      title: 'Care and updates',
      text: 'We keep your site up to date after launch.',
      href: '/services',
      ctaLabel: 'Learn more',
    },
  ],
});
