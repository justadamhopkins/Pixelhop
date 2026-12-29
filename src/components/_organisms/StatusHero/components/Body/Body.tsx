import { type ComponentPropsWithoutRef } from 'react';

import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';

import { statusHeroVariants } from '../../StatusHero.variants';

export interface IStatusHeroBodyProps extends TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'div'>, 'children'>
> {
  title: string;
  lede?: string;
}

export const Body = ({ title, lede, children }: IStatusHeroBodyProps) => {
  const classNames = statusHeroVariants();

  return (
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
      {children}
    </div>
  );
};
