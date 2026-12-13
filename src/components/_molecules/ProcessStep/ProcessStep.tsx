import { Card } from '@atoms/Card';
import { Heading, type THeadingVariants } from '@atoms/Heading';
import { Tile, type TTileProps } from '@atoms/Tile';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TProcessStepVariants,
  processStepVariants,
} from './ProcessStep.variants';

const tileVariantMap = {
  primary: 'primary',
  accentYellow: 'secondary',
  accentInk: 'primary',
} as const satisfies Record<
  NonNullable<TProcessStepVariants['variant']>,
  TTileProps['variant']
>;

const headingVariantMap = {
  primary: 'primary',
  accentYellow: 'primary',
  accentInk: 'onInk',
} as const satisfies Record<
  NonNullable<TProcessStepVariants['variant']>,
  THeadingVariants['variant']
>;

export interface IProcessStepProps
  extends
    TProcessStepVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> {
  number: string;
  title: string;
  detail?: string;
}

export const ProcessStep = ({
  number,
  title,
  detail,
  variant = 'primary',
  children,
  ...rest
}: IProcessStepProps) => {
  const classNames = processStepVariants({ variant });

  return (
    <Card
      {...rest}
      size="md"
      variant={variant}
    >
      <div className={classNames.body}>
        <Tile
          size="sm"
          variant={tileVariantMap[variant]}
        >
          <span className={classNames.number}>{number}</span>
        </Tile>
        <Heading
          as="h3"
          size="titleM"
          variant={headingVariantMap[variant]}
        >
          {title}
        </Heading>
        <p className={classNames.text}>{children}</p>
        {detail && <p className={classNames.detail}>{detail}</p>}
      </div>
    </Card>
  );
};
