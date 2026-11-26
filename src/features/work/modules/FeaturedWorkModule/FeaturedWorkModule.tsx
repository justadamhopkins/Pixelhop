import { Icon } from '@atoms/Icon';
import { TextLink } from '@atoms/TextLink';
import { type MODULE_TYPE } from '@features/page/constants';
import { type TModuleBase } from '@features/page/types';
import { type TAction } from '@features/shared/components/Action';
import { SectionHeader } from '@features/shared/components/SectionHeader';
import { ProjectList } from '@organisms/ProjectList';
import Link from 'next/link';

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
  sticker?: string;
  href: string;
  ctaLabel: string;
  image: TProjectImage;
};

export type TFeaturedWorkModuleData = TModuleBase & {
  type: typeof MODULE_TYPE.FEATURED_WORK;
  eyebrow: string;
  title: string;
  projects: TProject[];
  footerAction: TAction;
};

export const FeaturedWorkModule = ({
  anchorId,
  eyebrow,
  title,
  projects,
  footerAction,
}: TFeaturedWorkModuleData) => (
  <ProjectList
    id={anchorId}
    variant="accentBlue"
  >
    <SectionHeader
      eyebrow={eyebrow}
      title={title}
    />
    <ProjectList.Items
      items={projects}
      getId={({ item }) => item.slug}
      render={({ item }) => (
        <ProjectItem
          tag={item.tag}
          title={item.title}
          description={item.description}
          meta={item.meta}
          sticker={item.sticker}
          href={item.href}
          ctaLabel={item.ctaLabel}
          imageSrc={item.image.src}
        />
      )}
    />
    <ProjectList.Footer>
      <TextLink
        as={Link}
        href={footerAction.href}
      >
        {footerAction.label}
        <Icon
          name="arrow-right"
          size="sm"
        />
      </TextLink>
    </ProjectList.Footer>
  </ProjectList>
);
