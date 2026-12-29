import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { caseStudyVariants } from '../../CaseStudy.variants';

export type TCaseStudyDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TCaseStudyDescriptionProps) => {
  const classNames = caseStudyVariants();

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};
