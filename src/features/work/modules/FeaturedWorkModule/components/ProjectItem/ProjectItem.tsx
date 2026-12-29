import Image from 'next/image';

import { type TIconName } from '@atoms/Icon';
import { ProjectCard } from '@molecules/ProjectCard';
import { type TMaybeUndefined } from '@typings/utils';

export interface IProjectItem {
  tag: string;
  title: string;
  description: string;
  meta?: TMaybeUndefined<string>;
  sticker?: TMaybeUndefined<TIconName>;
  href: string;
  ctaLabel: string;
  imageSrc: string;
}

// The title link covers the whole card and names the project, so the
// screenshot is decorative here. The data keeps `image.alt` for uses outside a link.

export const ProjectItem = ({
  tag,
  title,
  description,
  meta,
  sticker,
  href,
  ctaLabel,
  imageSrc,
}: IProjectItem) => (
  <ProjectCard>
    <ProjectCard.Media>
      <Image
        src={imageSrc}
        alt=""
        fill={true}
        sizes="(min-width: 48rem) 60vw, 100vw"
      />
    </ProjectCard.Media>
    <ProjectCard.Body>
      <ProjectCard.Content>
        <ProjectCard.Tag>{tag}</ProjectCard.Tag>
        <ProjectCard.Title href={href}>{title}</ProjectCard.Title>
        <ProjectCard.Description>{description}</ProjectCard.Description>
        {meta && <ProjectCard.Meta>{meta}</ProjectCard.Meta>}
      </ProjectCard.Content>
      <ProjectCard.Cta>{ctaLabel}</ProjectCard.Cta>
    </ProjectCard.Body>
    {sticker && <ProjectCard.Sticker icon={sticker} />}
  </ProjectCard>
);
