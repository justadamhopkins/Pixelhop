'use client';

import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { useProjectCardContext } from '../../ProjectCardProvider';

export type TProjectCardCtaProps = TWithoutClassName<
  Pick<ComponentPropsWithoutRef<'span'>, 'children'>
>;

export const Cta = ({ children }: TProjectCardCtaProps) => {
  const { variants } = useProjectCardContext('ProjectCard.Cta');

  return (
    <Button
      as="span"
      aria-hidden={true}
      variant="accentInk"
      size={variants.layout === 'compact' ? 'sm' : 'md'}
    >
      {children}
      <Icon
        name="arrow-up-right"
        size="inherit"
      />
    </Button>
  );
};
