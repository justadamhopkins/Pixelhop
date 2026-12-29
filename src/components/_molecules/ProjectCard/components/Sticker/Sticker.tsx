import { type ComponentPropsWithoutRef } from 'react';

import { Icon, type TIconName } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';

import { projectCardVariants } from '../../ProjectCard.variants';

export type TProjectCardStickerProps = TWithoutClassName<
  Omit<ComponentPropsWithoutRef<'div'>, 'children'>
> & {
  icon: TIconName;
};

export const Sticker = ({ icon, ...rest }: TProjectCardStickerProps) => {
  const classNames = projectCardVariants();

  return (
    <div
      {...rest}
      className={classNames.sticker}
    >
      <Icon name={icon} />
    </div>
  );
};
