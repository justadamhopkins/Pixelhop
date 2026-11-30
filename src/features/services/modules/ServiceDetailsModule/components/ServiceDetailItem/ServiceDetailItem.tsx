import { ServiceDetail } from '@molecules/ServiceDetail';

export interface IServiceDetailItem {
  slug: string;
  title: string;
  text: string;
}

export const ServiceDetailItem = ({
  slug,
  title,
  text,
}: IServiceDetailItem) => (
  <ServiceDetail
    id={slug}
    title={title}
  >
    {text}
  </ServiceDetail>
);
