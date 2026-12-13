import { Card } from '@atoms/Card';
import { Tag } from '@atoms/Tag';
import { type TPolymorphicProps } from '@typings/polymorphic';
import { type ElementType } from 'react';

import {
  type TCaseStudyVariants,
  caseStudyVariants,
} from './CaseStudy.variants';
import { CaseStudyProvider } from './CaseStudyProvider';
import { Body } from './components/Body';
import { Content } from './components/Content';
import { Description } from './components/Description';
import { Detail } from './components/Detail';
import { Media } from './components/Media';
import { Sticker } from './components/Sticker';
import { Title } from './components/Title';

export type TCaseStudyProps<C extends ElementType = 'article'> =
  TPolymorphicProps<C, TCaseStudyVariants>;

export const CaseStudy = <C extends ElementType = 'article'>({
  as,
  variant = 'primary',
  children,
  ...rest
}: TCaseStudyProps<C>) => {
  const Component: ElementType = as ?? 'article';
  const variants = { variant };
  const classNames = caseStudyVariants(variants);

  return (
    <CaseStudyProvider variants={variants}>
      <Card
        {...rest}
        as={Component}
        isFullBleed={true}
      >
        <div className={classNames.root}>{children}</div>
      </Card>
    </CaseStudyProvider>
  );
};

CaseStudy.Media = Media;
CaseStudy.Sticker = Sticker;
CaseStudy.Body = Body;
CaseStudy.Content = Content;
CaseStudy.Tag = Tag;
CaseStudy.Title = Title;
CaseStudy.Description = Description;
CaseStudy.Detail = Detail;
