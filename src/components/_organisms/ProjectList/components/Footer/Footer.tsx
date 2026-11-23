import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectListVariants } from '../../ProjectList.variants';

export type TProjectListFooterProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
>;

export const Footer = ({ children }: TProjectListFooterProps) => {
  const classNames = projectListVariants();

  return <div className={classNames.footer}>{children}</div>;
};
