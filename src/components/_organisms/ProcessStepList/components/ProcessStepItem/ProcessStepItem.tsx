import { Icon } from '@atoms/Icon';
import { type IProcessStepProps, ProcessStep } from '@molecules/ProcessStep';

import {
  type TProcessStepItemVariants,
  processStepItemVariants,
} from './ProcessStepItem.variants';

export interface IProcessStepItemProps
  extends
    TProcessStepItemVariants,
    Pick<
      IProcessStepProps,
      'number' | 'title' | 'detail' | 'variant' | 'children'
    > {}

export const ProcessStepItem = ({
  number,
  title,
  detail,
  variant,
  hasArrow,
  children,
}: IProcessStepItemProps) => (
  <li className={processStepItemVariants({ hasArrow })}>
    <div className="grid min-w-0 flex-1">
      <ProcessStep
        number={number}
        title={title}
        detail={detail}
        variant={variant}
      >
        {children}
      </ProcessStep>
    </div>
    {hasArrow && (
      <span
        aria-hidden="true"
        className="flex shrink-0 items-center justify-center max-md:rotate-90 max-md:self-center max-md:py-3.5 md:px-3"
      >
        <Icon
          name="process-arrow"
          size="xl"
        />
      </span>
    )}
  </li>
);
