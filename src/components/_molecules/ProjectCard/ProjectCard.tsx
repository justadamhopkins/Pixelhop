import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { Body } from './components/Body';
import { Content } from './components/Content';
import { Cta } from './components/Cta';
import { Description } from './components/Description';
import { Media } from './components/Media';
import { Meta } from './components/Meta';
import { Sticker } from './components/Sticker';
import { Title } from './components/Title';
import {
  type TProjectCardVariants,
  projectCardVariants,
} from './ProjectCard.variants';
import { ProjectCardProvider } from './ProjectCardProvider';

export interface IProjectCardProps
  extends
    TProjectCardVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'article'>> {}

export const ProjectCard = ({
  variant = 'primary',
  layout = 'featured',
  children,
  ...rest
}: IProjectCardProps) => {
  const variants = { variant, layout };
  const classNames = projectCardVariants(variants);

  return (
    <ProjectCardProvider variants={variants}>
      <Card
        {...rest}
        as="article"
        variant="accentYellow"
        isFullBleed={true}
      >
        <div className={classNames.root}>{children}</div>
      </Card>
    </ProjectCardProvider>
  );
};

ProjectCard.Media = Media;
ProjectCard.Body = Body;
ProjectCard.Content = Content;
ProjectCard.Tag = Tag;
ProjectCard.Title = Title;
ProjectCard.Description = Description;
ProjectCard.Meta = Meta;
ProjectCard.Cta = Cta;
ProjectCard.Sticker = Sticker;
