import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardBodyProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Body = ({ children, ...rest }: TProjectCardBodyProps) => {
  const classNames = projectCardVariants();

  return (
    <div
      {...rest}
      className={classNames.body}
    >
      {children}
    </div>
  );
};
