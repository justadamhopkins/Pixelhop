import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardContentProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Content = ({ children, ...rest }: TProjectCardContentProps) => {
  const classNames = projectCardVariants();

  return (
    <div
      {...rest}
      className={classNames.content}
    >
      {children}
    </div>
  );
};
