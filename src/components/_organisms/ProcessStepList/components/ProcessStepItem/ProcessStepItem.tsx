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
  isRowEnd,
  children,
}: IProcessStepItemProps) => {
  const classNames = processStepItemVariants({ hasArrow, isRowEnd });

  return (
    <li className={classNames.root}>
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
          className={classNames.arrow}
        >
          <Icon
            name="process-arrow"
            size="xl"
          />
        </span>
      )}
    </li>
  );
};
