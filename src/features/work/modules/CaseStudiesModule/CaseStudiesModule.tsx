import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { ProjectList } from '@organisms/ProjectList';
import { type TImage } from '@typings/client';

import { CaseStudyItem } from './components/CaseStudyItem';

export type TCaseStudy = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  brief: string;
  whatWeDid: string;
  sticker?: string;
  image: TImage;
};

export type TCaseStudiesModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.CASE_STUDIES;
  caseStudies: TCaseStudy[];
};

export const CaseStudiesModule = ({
  anchorId,
  caseStudies,
}: TCaseStudiesModuleData) => (
  <ProjectList
    id={anchorId}
    variant="primary"
    size="afterHero"
  >
    <ProjectList.Items
      items={caseStudies}
      getId={({ item }) => item.slug}
      render={({ item }) => (
        <CaseStudyItem
          tag={item.tag}
          title={item.title}
          description={item.description}
          brief={item.brief}
          whatWeDid={item.whatWeDid}
          sticker={item.sticker}
          imageSrc={item.image.src}
          imageAlt={item.image.alt}
        />
      )}
    />
  </ProjectList>
);
