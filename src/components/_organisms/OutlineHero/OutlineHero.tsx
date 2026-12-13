import { OutlineDisplay } from '@atoms/OutlineDisplay';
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
  text: string;
  lede?: string;
}

export const OutlineHero = ({
  variant,
  text,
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
        <OutlineDisplay
          as="h1"
          size="displayXl"
          text={text}
        />
        {lede && <p className={classNames.lede}>{lede}</p>}
        {children && <div className={classNames.extra}>{children}</div>}
      </div>
    </SectionLayout>
  );
};
