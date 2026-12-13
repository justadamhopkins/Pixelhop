import { type IProcessStepProps, ProcessStep } from '@molecules/ProcessStep';

import { processStepItemVariants } from './ProcessStepItem.variants';

export type TProcessStepItemProps = Pick<
  IProcessStepProps,
  'number' | 'title' | 'detail' | 'variant' | 'children'
>;

export const ProcessStepItem = ({
  number,
  title,
  detail,
  variant,
  children,
}: TProcessStepItemProps) => (
  <li className={processStepItemVariants()}>
    <ProcessStep
      number={number}
      title={title}
      detail={detail}
      variant={variant}
    >
      {children}
    </ProcessStep>
  </li>
);
