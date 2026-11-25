import { ProjectCard } from '@molecules/ProjectCard';
import Image from 'next/image';
import Link from 'next/link';

export interface IProjectItemProps {
  tag: string;
  title: string;
  description: string;
  meta?: string;
  sticker?: string;
  href: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export const ProjectItem = ({
  tag,
  title,
  description,
  meta,
  sticker,
  href,
  ctaLabel,
  imageSrc,
  imageAlt,
}: IProjectItemProps) => {
  const isSvg = imageSrc.endsWith('.svg');

  return (
    <ProjectCard
      as={Link}
      href={href}
    >
      <ProjectCard.Media>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill={true}
          sizes="(min-width: 48rem) 60vw, 100vw"
          unoptimized={isSvg}
        />
      </ProjectCard.Media>
      <ProjectCard.Body>
        <ProjectCard.Content>
          <ProjectCard.Tag case="sentence">{tag}</ProjectCard.Tag>
          <ProjectCard.Title>{title}</ProjectCard.Title>
          <ProjectCard.Description>{description}</ProjectCard.Description>
          {meta && <ProjectCard.Meta>{meta}</ProjectCard.Meta>}
        </ProjectCard.Content>
        <ProjectCard.Cta>{ctaLabel}</ProjectCard.Cta>
      </ProjectCard.Body>
      {sticker && <ProjectCard.Sticker>{sticker}</ProjectCard.Sticker>}
    </ProjectCard>
  );
};
