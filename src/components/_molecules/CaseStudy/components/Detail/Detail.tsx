import { type ComponentPropsWithoutRef } from 'react';

import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export interface ICaseStudyDetailProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'title'>
> {
  title: string;
}

export const Detail = ({ title, children, ...rest }: ICaseStudyDetailProps) => {
  const classNames = caseStudyVariants();

  return (
    <div
      {...rest}
      className={classNames.detail}
    >
      <Heading
        as="h3"
        size="titleM"
      >
        {title}
      </Heading>
      <p className={classNames.detailText}>{children}</p>
    </div>
  );
};
