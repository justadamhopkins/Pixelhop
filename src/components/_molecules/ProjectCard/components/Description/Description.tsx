import { type ComponentPropsWithoutRef } from 'react';

import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardDescriptionProps = TWithoutClassName<
  ComponentPropsWithoutRef<'p'>
>;

export const Description = ({
  children,
  ...rest
}: TProjectCardDescriptionProps) => {
  const classNames = projectCardVariants();

  return (
    <p
      {...rest}
      className={classNames.description}
    >
      {children}
    </p>
  );
};
