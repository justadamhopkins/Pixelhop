import Link from 'next/link';

import { Button } from '@atoms/Button';
import { Icon } from '@atoms/Icon';
import { Illustration, type TIllustrationName } from '@atoms/Illustration';
import { type TAction } from '@features/shared/components/Action';
import {
  ServiceDetail,
  type TServiceDetailVariants,
} from '@molecules/ServiceDetail';
import { VisuallyHidden } from '@utilities/VisuallyHidden';

export interface IServiceDetailItem extends TServiceDetailVariants {
  slug: string;
  title: string;
  text: string;
  art: TIllustrationName;
  action: TAction;
}

export const ServiceDetailItem = ({
  slug,
  title,
  text,
  art,
  action,
  variant,
  layout,
}: IServiceDetailItem) => (
  <ServiceDetail
    id={slug}
    variant={variant}
    layout={layout}
  >
    <ServiceDetail.Content>
      <ServiceDetail.Title headingAs="h3">{title}</ServiceDetail.Title>
      <ServiceDetail.Text>{text}</ServiceDetail.Text>
      <Button
        as={Link}
        href={action.href}
        variant="accentInk"
      >
        {action.label}
        <VisuallyHidden> for {title.toLowerCase()}</VisuallyHidden>
        <Icon
          name="arrow-right"
          size="inherit"
        />
      </Button>
    </ServiceDetail.Content>
    <ServiceDetail.Art>
      <Illustration name={art} />
    </ServiceDetail.Art>
  </ServiceDetail>
);
