import { Card } from '@atoms/Card';
import { type TWithoutClassName } from '@typings/utils';
import { type ComponentPropsWithoutRef } from 'react';

import { Art } from './components/Art';
import { Content } from './components/Content';
import { Text } from './components/Text';
import { Title } from './components/Title';
import {
  type TServiceDetailVariants,
  serviceDetailVariants,
} from './ServiceDetail.variants';
import { ServiceDetailProvider } from './ServiceDetailProvider';

export interface IServiceDetailProps
  extends
    TServiceDetailVariants,
    TWithoutClassName<ComponentPropsWithoutRef<'article'>> {}

/**
 * A service row: `ServiceDetail.Content` (Title, Text, actions) and an
 * optional `ServiceDetail.Art`. `layout` puts the art at the start or end on
 * `lg`; below `lg` it sits on top.
 */
export const ServiceDetail = ({
  variant = 'primary',
  layout = 'artEnd',
  children,
  ...rest
}: IServiceDetailProps) => {
  const variants = { variant, layout };
  const classNames = serviceDetailVariants(variants);

  return (
    <ServiceDetailProvider variants={variants}>
      <Card
        {...rest}
        as="article"
        variant={variant}
        isFullBleed={true}
      >
        <div className={classNames.root}>{children}</div>
      </Card>
    </ServiceDetailProvider>
  );
};

ServiceDetail.Content = Content;
ServiceDetail.Title = Title;
ServiceDetail.Text = Text;
ServiceDetail.Art = Art;
