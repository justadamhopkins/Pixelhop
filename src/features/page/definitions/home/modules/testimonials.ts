import { MODULE_TYPE } from '@features/page/constants';
import { type ITestimonialsModuleData } from '@features/testimonials/modules/TestimonialsModule';

export const createTestimonialsModule = (): ITestimonialsModuleData => ({
  type: MODULE_TYPE.TESTIMONIALS,
  _key: 'testimonials',
  eyebrow: '05 Testimonials',
  title: 'What clients say',
  testimonial: {
    quote: '[A short quote from a real client goes here once collected.]',
    name: '[Client name]',
    business: '[Business name]',
    sticker: 'Sample quote',
  },
});
