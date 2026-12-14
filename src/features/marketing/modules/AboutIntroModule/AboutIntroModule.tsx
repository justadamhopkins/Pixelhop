import { Illustration } from '@atoms/Illustration';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { SectionLayout } from '@organisms/SectionLayout';
import { SplitSection } from '@organisms/SplitSection';
import { ListRenderer } from '@utilities/ListRenderer';

export type TAboutIntroModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.ABOUT_INTRO;
  title: string;
  paragraphs: string[];
};

export const AboutIntroModule = ({
  anchorId,
  title,
  paragraphs,
}: TAboutIntroModuleData) => (
  <SplitSection id={anchorId}>
    <SplitSection.Copy>
      <SectionLayout.Title size="displayS">{title}</SectionLayout.Title>
      <ListRenderer
        items={paragraphs.map(text => ({ text }))}
        getId={({ item }) => item.text}
        render={({ item }) => <p>{item.text}</p>}
      />
    </SplitSection.Copy>
    <SplitSection.Art>
      <SplitSection.Stage>
        <Illustration name="bunny" />
      </SplitSection.Stage>
    </SplitSection.Art>
  </SplitSection>
);
