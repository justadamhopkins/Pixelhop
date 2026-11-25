import { HOME_PAGE } from '@features/page/definitions/home';

describe('HOME_PAGE', () => {
  it('survives a JSON round trip unchanged', () => {
    expect(JSON.parse(JSON.stringify(HOME_PAGE))).toStrictEqual(HOME_PAGE);
  });

  it('gives every module a unique _key', () => {
    const keys = HOME_PAGE.modules.map(module => module._key);

    expect(new Set(keys).size).toBe(keys.length);
  });

  it('lists the seven modules in page order', () => {
    expect(HOME_PAGE.modules.map(module => module.type)).toStrictEqual([
      'HERO',
      'WHY_PIXELHOP',
      'SERVICES',
      'FEATURED_WORK',
      'HOW_WE_WORK',
      'TESTIMONIALS',
      'CONTACT',
    ]);
  });
});
