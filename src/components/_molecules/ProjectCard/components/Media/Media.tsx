'use client';

import { BrowserFrame } from '@atoms/BrowserFrame';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { projectCardVariants } from '../../ProjectCard.variants';
import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardMediaProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const Media = ({ children, ...rest }: TProjectCardMediaProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Media');
  const classNames = projectCardVariants(variants);

  return (
    <div
      {...rest}
      className={classNames.media}
    >
      <div className={classNames.frame}>
        <BrowserFrame
          hasUrlBar={true}
          hasShadow={false}
        >
          <div className={classNames.screen}>{children}</div>
        </BrowserFrame>
      </div>
    </div>
  );
};
