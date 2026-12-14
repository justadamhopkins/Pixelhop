import { type TValueOf } from '@typings/utils';

export const MODULE_TYPE = {
  HERO: 'HERO',
  SERVICES: 'SERVICES',
  SERVICE_DETAILS: 'SERVICE_DETAILS',
  FEATURED_WORK: 'FEATURED_WORK',
  HOW_WE_WORK: 'HOW_WE_WORK',
  TEXT_HERO: 'TEXT_HERO',
  CASE_STUDIES: 'CASE_STUDIES',
  NEXT_LAUNCH: 'NEXT_LAUNCH',
} as const;

export type TModuleType = TValueOf<typeof MODULE_TYPE>;
