import { type ComponentPropsWithoutRef } from 'react';

import { Heading, type THeadingVariants } from '@atoms/Heading';
import { type TMaybeUndefined, type TWithoutClassName } from '@typings/utils';

import {
  type TProcessStepVariants,
  processStepVariants,
} from './ProcessStep.variants';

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
  number?: TMaybeUndefined<string>;
  title: string;
  detail?: TMaybeUndefined<string>;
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
    <div
      {...rest}
      className={classNames.root}
    >
      <div className={classNames.layout}>
        <div className={classNames.name}>
          {number && <span className={classNames.number}>{number}</span>}
          <Heading
            as="h3"
            size="displayL"
            variant={headingVariantMap[variant]}
          >
            {title}
          </Heading>
        </div>
        <div className={classNames.body}>
          <p className={classNames.text}>{children}</p>
          {detail && <p className={classNames.detail}>{detail}</p>}
        </div>
      </div>
    </div>
  );
};
