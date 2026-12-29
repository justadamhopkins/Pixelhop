import { type ComponentPropsWithoutRef } from 'react';

import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardMediaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Media = ({ children, ...rest }: TProjectCardMediaProps) => {
  const classNames = projectCardVariants();

  return (
    <div
      {...rest}
      className={classNames.media}
    >
      <div className={classNames.frame}>
        <BrowserFrame>
          <div className={classNames.screen}>{children}</div>
        </BrowserFrame>
      </div>
    </div>
  );
};
