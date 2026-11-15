import { Heading } from '@atoms/Heading';
import { Icon, type TIconName } from '@atoms/Icon';
import { Tile } from '@atoms/Tile';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TReasonItemVariants,
  reasonItemVariants,
} from './ReasonItem.variants';

export type TReasonIcon = Extract<
  TIconName,
  'ai-native' | 'fast-turnaround' | 'direct-to-team' | 'attention-to-detail'
>;

export interface IReasonItemProps
  extends
    TReasonItemVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'div'>, 'title'>> {
  icon: TReasonIcon;
  title: string;
}

/** One "why us" row. `children` is the text. The organism's `li` draws the divider. */
export const ReasonItem = ({
  icon,
  title,
  variant,
  children,
  ...rest
}: IReasonItemProps) => {
  const classNames = reasonItemVariants({ variant });

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      <Tile
        variant="secondary"
        size="lg"
        hasShadow
      >
        <Icon
          name={icon}
          size="lg"
        />
      </Tile>
      <div className={classNames.body}>
        <Heading
          as="h3"
          size="h3"
        >
          {title}
        </Heading>
        <p className={classNames.text}>{children}</p>
      </div>
    </div>
  );
};
