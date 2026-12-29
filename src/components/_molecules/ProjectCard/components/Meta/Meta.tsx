import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardMetaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Meta = ({ children, ...rest }: TProjectCardMetaProps) => {
  const classNames = projectCardVariants();

  return (
    <p
      {...rest}
      className={classNames.meta}
    >
      {children}
    </p>
  );
};
