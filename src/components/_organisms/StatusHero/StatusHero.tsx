import { Heading } from '@atoms/Heading';
import {
  SectionLayout,
  type TSectionLayoutVariants,
} from '@organisms/SectionLayout';
import { type TWithoutClassName } from '@typings/utils';
import { Children, type ComponentPropsWithoutRef, isValidElement } from 'react';

import { Actions } from './components/Actions';
import { Reels } from './components/Reels';
import { statusHeroVariants } from './StatusHero.variants';

export interface IStatusHeroProps extends TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'section'>, 'title'>
> {
  variant?: Exclude<TSectionLayoutVariants['variant'], 'onInk'>;
  title: string;
  lede?: string;
}

export const StatusHero = ({
  variant,
  title,
  lede,
  children,
  ...rest
}: IStatusHeroProps) => {
  const classNames = statusHeroVariants();
  const parts = Children.toArray(children);
  const isReels = (part: (typeof parts)[number]) =>
    isValidElement(part) && part.type === Reels;

  return (
    <SectionLayout
      {...rest}
      variant={variant}
      size="sm"
    >
      <div className={classNames.root}>
        {parts.filter(isReels)}
        <div className={classNames.body}>
          <div className={classNames.text}>
            <Heading
              as="h1"
              size="titleL"
            >
              {title}
            </Heading>
            {lede && <p className={classNames.lede}>{lede}</p>}
          </div>
          {parts.filter(part => !isReels(part))}
        </div>
      </div>
    </SectionLayout>
  );
};

StatusHero.Reels = Reels;
StatusHero.Actions = Actions;
