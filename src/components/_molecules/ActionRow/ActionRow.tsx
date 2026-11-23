import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { actionRowVariants } from './ActionRow.variants';
import { Actions } from './components/Actions';
import { Content } from './components/Content';

export type TActionRowProps = TWithoutClassName<
  ComponentPropsWithoutRef<'div'>
>;

export const ActionRow = ({ children, ...rest }: TActionRowProps) => {
  const classNames = actionRowVariants();

  return (
    <div
      {...rest}
      className={classNames.root}
    >
      {children}
    </div>
  );
};

ActionRow.Content = Content;
ActionRow.Actions = Actions;
