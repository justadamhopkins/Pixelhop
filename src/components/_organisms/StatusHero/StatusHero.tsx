import { type ComponentPropsWithoutRef } from 'react';

import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';

import { Actions } from './components/Actions';
import { Body } from './components/Body';
import { Reels } from './components/Reels';
import { statusHeroVariants } from './StatusHero.variants';

export interface IStatusHeroProps extends TWithoutClassName<
  ComponentPropsWithoutRef<'section'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
}

export const StatusHero = ({
  variant,
  children,
  ...rest
}: IStatusHeroProps) => (
  <SectionLayout
    {...rest}
    variant={variant}
    size="status"
  >
    <div className={statusHeroVariants().root}>{children}</div>
  </SectionLayout>
);

StatusHero.Reels = Reels;
StatusHero.Body = Body;
StatusHero.Actions = Actions;
