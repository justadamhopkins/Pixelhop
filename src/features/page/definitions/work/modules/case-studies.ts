import { MODULE_TYPE } from '@features/page/constants';
import { type TCaseStudiesModuleData } from '@features/work/modules/CaseStudiesModule';

export const createCaseStudiesModule = (): TCaseStudiesModuleData => ({
  type: MODULE_TYPE.CASE_STUDIES,
  _key: 'case-studies',
  caseStudies: [
    {
      slug: 'speech-hoppy',
      tag: 'Web design',
      title: 'Speech Hoppy',
      description: '[One line on the project and what we built]',
      brief: '[What Speech Hoppy needed from its site]',
      whatWeDid: '[Design, build and anything else we delivered]',
      sticker: 'Launching soon •',
      image: {
        src: '/images/work/speech-hoppy.webp',
        alt: 'Two children stretching pink slime at a classroom table',
        width: 1379,
        height: 920,
      },
    },
  ],
});
