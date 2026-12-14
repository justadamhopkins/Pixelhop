import { type TIconName } from '@atoms/Icon';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { Action, type TAction } from '@features/shared/components/Action';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { ProjectList } from '@organisms/ProjectList';

import { ProjectItem } from './components/ProjectItem';

export type TProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type TProject = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  meta?: string;
  sticker?: 'LAUNCHING_SOON';
  href: string;
  ctaLabel: string;
  image: TProjectImage;
};

const stickerIconMap = {
  LAUNCHING_SOON: 'sticker-round',
} satisfies Record<NonNullable<TProject['sticker']>, TIconName>;

export type TFeaturedWorkModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.FEATURED_WORK;
  title: string;
  projects: TProject[];
  action: TAction;
};

export const FeaturedWorkModule = ({
  anchorId,
  title,
  projects,
  action,
}: TFeaturedWorkModuleData) => (
  <ProjectList id={anchorId}>
    <SectionHeader title={title}>
      <Action
        action={action}
        variant="secondary"
        size="sm"
        icon="arrow-up-right"
      />
    </SectionHeader>
    <ProjectList.Items
      items={projects}
      getId={({ item }) => item.slug}
      render={({ item }) => (
        <ProjectItem
          tag={item.tag}
          title={item.title}
          description={item.description}
          meta={item.meta}
          sticker={item.sticker && stickerIconMap[item.sticker]}
          href={item.href}
          ctaLabel={item.ctaLabel}
          imageSrc={item.image.src}
        />
      )}
    />
  </ProjectList>
);
