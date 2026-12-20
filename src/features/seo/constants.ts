import { SITE_URL } from '@constants/site';

export const toAbsoluteUrl = (path: string) =>
  new URL(path, SITE_URL).toString();

export const SCHEMA_ID = {
  ORGANIZATION: toAbsoluteUrl('/#organization'),
  WEBSITE: toAbsoluteUrl('/#website'),
  PERSON: toAbsoluteUrl('/about#adam-hopkins'),
  ABOUT_PAGE: toAbsoluteUrl('/about#about-page'),
} as const;
