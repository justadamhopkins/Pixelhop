import { type ComponentPropsWithoutRef } from 'react';

import {
  OutlineDisplay,
  type TOutlineDisplayProps,
} from '@atoms/OutlineDisplay';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TMaybeUndefined, type TWithoutClassName } from '@typings/utils';

import { outlineHeroVariants } from './OutlineHero.variants';

export interface IOutlineHeroProps extends TWithoutClassName<
  ComponentPropsWithoutRef<'section'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
  size?: Extract<
    TOutlineDisplayProps['size'],
    'displayXl' | 'fill' | 'fillLong'
  >;
  text: string;
  markCharacter?: string;
  lede?: TMaybeUndefined<string>;
}

export const OutlineHero = ({
  variant,
  size = 'displayXl',
  text,
  markCharacter,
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
          size={size}
          text={text}
          markCharacter={markCharacter}
        />
        {lede && <p className={classNames.lede}>{lede}</p>}
        {children && <div className={classNames.extra}>{children}</div>}
      </div>
    </SectionLayout>
  );
};
