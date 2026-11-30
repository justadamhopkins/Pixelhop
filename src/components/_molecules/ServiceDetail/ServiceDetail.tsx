import { Card } from '@atoms/Card';
import { Heading } from '@atoms/Heading';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import {
  type TServiceDetailVariants,
  serviceDetailVariants,
} from './ServiceDetail.variants';

export interface IServiceDetailProps
  extends
    TServiceDetailVariants,
    TWithoutClassName<Omit<ComponentPropsWithoutRef<'article'>, 'title'>> {
  title: string;
}

export const ServiceDetail = ({
  title,
  variant = 'primary',
  children,
  ...rest
}: IServiceDetailProps) => {
  const classNames = serviceDetailVariants({ variant });

  return (
    <Card
      {...rest}
      as="article"
      size="lg"
      isFullBleed={true}
    >
      <div className={classNames.root}>
        <div className={classNames.title}>
          <Heading
            as="h3"
            size="h3"
          >
            {title}
          </Heading>
        </div>
        <div className={classNames.body}>
          <p className={classNames.text}>{children}</p>
        </div>
      </div>
    </Card>
  );
};
