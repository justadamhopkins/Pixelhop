import { type IReasonItemProps, ReasonItem } from '@molecules/ReasonItem';

import { reasonListItemVariants } from './ReasonListItem.variants';

export type TReasonListItemProps = Pick<
  IReasonItemProps,
  'icon' | 'title' | 'variant' | 'children'
>;

export const ReasonListItem = ({
  icon,
  title,
  variant,
  children,
}: TReasonListItemProps) => (
  <li className={reasonListItemVariants()}>
    <ReasonItem
      icon={icon}
      title={title}
      variant={variant}
    >
      {children}
    </ReasonItem>
  </li>
);
