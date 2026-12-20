import { MODULE_TYPE } from '@features/page/constants';
import { type TServiceDetailsModuleData } from '@features/services/modules/ServiceDetailsModule';

export const createServiceDetailsModule = (): TServiceDetailsModuleData => ({
  type: MODULE_TYPE.SERVICE_DETAILS,
  _key: 'service-details',
  title: 'Our services',
  services: [
    {
      slug: 'design',
      title: 'Design',
      text: 'A custom design shaped around your business and the people you want to reach. You see it take shape and have your say along the way.',
      art: 'WEBSITE_DESIGN',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'development',
      title: 'Development',
      text: "Whether it's a site you can update yourself, an online shop or a custom web app, we build it to load fast and work properly on any device, with SEO foundations considered from the start. AI workflows take on the repetitive work, so you go live sooner.",
      art: 'WEBSITE_DEVELOPMENT',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'branding',
      title: 'Branding and rebrands',
      text: 'Starting out or ready for a change? We create a look that fits your business and carries through to everything we build.',
      art: 'BRANDING',
      action: { label: 'Start your project', href: '/contact' },
    },
    {
      slug: 'care',
      title: 'Care and updates',
      text: "Launch day isn't the end. We keep what we've built up to date, so it keeps working the way it should.",
      art: 'CARE',
      action: { label: 'Start your project', href: '/contact' },
    },
  ],
});
