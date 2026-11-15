import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { Tile } from '@atoms/Tile';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TProcessStepVariants,
  processStepVariants,
} from './ProcessStep.variants';

export interface IProcessStepProps
  extends
    TProcessStepVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> {
  number: string;
  title: string;
  detail?: string;
}

/** One step of the process. `children` is the summary. The organism draws the arrows between steps. */
export const ProcessStep = ({
  number,
  title,
  detail,
  variant,
  children,
  ...rest
}: IProcessStepProps) => {
  const classNames = processStepVariants({ variant });

  return (
    <Card
      {...rest}
      size="md"
    >
      <div className={classNames.body}>
        <Tile size="sm">
          <span className={classNames.number}>{number}</span>
        </Tile>
        <Heading
          as="h3"
          size="h3"
        >
          {title}
        </Heading>
        <p className={classNames.text}>{children}</p>
        {detail && <p className={classNames.detail}>{detail}</p>}
      </div>
    </Card>
  );
};
