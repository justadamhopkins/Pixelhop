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
  <ServiceDetail id={slug}>
    <ServiceDetail.Content>
      <ServiceDetail.Title>{title}</ServiceDetail.Title>
      <ServiceDetail.Text>{text}</ServiceDetail.Text>
    </ServiceDetail.Content>
  </ServiceDetail>
);
