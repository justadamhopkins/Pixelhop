import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TTeamMemberVariants,
  teamMemberVariants,
} from './TeamMember.variants';

export interface ITeamMemberProps
  extends
    TTeamMemberVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'div'>> {
  name: string;
  role: string;
}

/** Team card. `children` is the photo, usually `<Image fill sizes>`. */
export const TeamMember = ({
  name,
  role,
  variant,
  children,
  ...rest
}: ITeamMemberProps) => {
  const classNames = teamMemberVariants({ variant });

  return (
    <Card
      {...rest}
      size="lg"
      hasPadding={false}
    >
      <div className={classNames.root}>
        <div className={classNames.photo}>{children}</div>
        <div className={classNames.body}>
          <Heading
            as="h3"
            size="h3"
          >
            {name}
          </Heading>
          <p className={classNames.role}>{role}</p>
        </div>
      </div>
    </Card>
  );
};
