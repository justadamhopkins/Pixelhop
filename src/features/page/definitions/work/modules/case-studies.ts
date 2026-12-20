import { MODULE_TYPE } from '@features/page/constants';
import { type TCaseStudiesModuleData } from '@features/work/modules/CaseStudiesModule';

export const createCaseStudiesModule = (): TCaseStudiesModuleData => ({
  type: MODULE_TYPE.CASE_STUDIES,
  _key: 'case-studies',
  caseStudies: [
    {
      slug: 'speech-hoppy',
      tag: 'Rebrand and website',
      title: 'Speech Hoppy',
      description:
        'A rebrand and a new website for Speech Hoppy, designed and built by us.',
      brief:
        'Speech Hoppy needed a new look and a website to introduce the business and what it offers.',
      whatWeDid:
        'A full rebrand, then a new website designed and built around it.',
      action: { label: 'Visit site', href: 'https://www.speechhoppy.com' },
      image: {
        src: '/images/work/speech-hoppy.webp',
        alt: 'Two children stretching pink slime at a classroom table',
        width: 1379,
        height: 920,
      },
    },
  ],
});
