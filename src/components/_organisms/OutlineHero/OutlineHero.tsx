import {
  OutlineDisplay,
  type TOutlineDisplayProps,
} from '@atoms/OutlineDisplay';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { outlineHeroVariants } from './OutlineHero.variants';

export interface IOutlineHeroProps extends TWithoutClassName<
  ComponentPropsWithoutRef<'section'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
  size?: Extract<TOutlineDisplayProps['size'], 'displayXl' | 'fill'>;
  text: string;
  hasMark?: boolean;
  lede?: string;
}

export const OutlineHero = ({
  variant,
  size = 'displayXl',
  text,
  hasMark,
  lede,
  children,
  ...rest
}: IOutlineHeroProps) => {
  const classNames = outlineHeroVariants();

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size="sm"
    >
      <div className={classNames.content}>
        <div className={classNames.display}>
          <OutlineDisplay
            as="h1"
            size={size}
            text={text}
            hasMark={hasMark}
          />
        </div>
        {lede && <p className={classNames.lede}>{lede}</p>}
        {children && <div className={classNames.extra}>{children}</div>}
      </div>
    </SectionLayout>
  );
};
