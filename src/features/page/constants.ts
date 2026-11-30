import { type TValueOf } from '@typings/utils';

export const MODULE_TYPE = {
  HERO: 'HERO',
  WHY_PIXELHOP: 'WHY_PIXELHOP',
  SERVICES: 'SERVICES',
  FEATURED_WORK: 'FEATURED_WORK',
  HOW_WE_WORK: 'HOW_WE_WORK',
  TESTIMONIALS: 'TESTIMONIALS',
  CONTACT: 'CONTACT',
  TEXT_HERO: 'TEXT_HERO',
  CASE_STUDIES: 'CASE_STUDIES',
} as const;

export type TModuleType = TValueOf<typeof MODULE_TYPE>;
